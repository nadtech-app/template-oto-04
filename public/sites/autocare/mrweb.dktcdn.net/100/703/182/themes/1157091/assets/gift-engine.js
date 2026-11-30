/**
 * gift-engine — tự động thêm/gỡ sản phẩm quà tặng theo ngưỡng giá trị giỏ hàng.
 *
 * Cấu hình đến từ snippets/gift-config.bwt (đọc theme settings rewards_N_*).
 * Chỉ nấc CAO NHẤT đã đạt ngưỡng được áp dụng → giỏ chứa tối đa 1 quà.
 *
 * Ghi chú thiết kế:
 * - So ngưỡng trên tổng tiền ĐÃ TRỪ giá các quà trong giỏ (qualifyingTotal), tránh quà tự
 *   giữ ngưỡng cho chính nó. Quà đúng chuẩn là 0đ nên phép trừ này thường vô hại.
 * - THÊM quà qua /cart/add.js (endpoint duy nhất tạo được line mới). XOÁ quà qua /cart/change.js
 *   với variantId (đặt quantity=0). KHÔNG dùng line index vì index dịch sau mỗi lần xoá.
 *   Lưu ý: /cart/change.js với variantId chưa có trong giỏ là no-op → KHÔNG dùng nó để thêm.
 * - KHÔNG gọi CartForm.quantityUpdate() — hàm đó tự gọi updateCart() gây đệ quy.
 * - Chống vòng lặp: cờ isReconciling + return sớm khi giỏ đã đúng trạng thái.
 */
(function () {
  "use strict";

  var config = null;
  var isReconciling = false;
  var stockCache = {};

  function readConfig() {
    if (config) return config;
    var el = document.getElementById("gift-config");
    config = { enabled: false, tiers: [] };
    if (el) {
      try {
        config = JSON.parse(el.textContent);
      } catch (err) {
        console.error("[gift-engine] Cấu hình quà tặng không hợp lệ:", err);
      }
    }
    return config;
  }

  /**
   * Variant id của MỌI nấc, bất kể enabled hay type.
   * Nếu chỉ lấy nấc type=gift đang bật thì khi merchant tắt nấc hoặc đổi sang
   * freeship/coupon, quà cũ sẽ kẹt vĩnh viễn trong giỏ khách vì không gì nhận ra nó.
   */
  function allGiftVariantIds(cfg) {
    return cfg.tiers
      .map(function (t) {
        return String(t.variantId || "");
      })
      .filter(Boolean);
  }

  /** Kiểm tra tồn kho trước khi thêm. Cache theo pageload. Lỗi mạng ⇒ coi như hết hàng. */
  function checkStock(tier) {
    var key = tier.handle + ":" + tier.variantId;
    if (key in stockCache) return stockCache[key];

    stockCache[key] = fetch("/products/" + encodeURIComponent(tier.handle) + ".js")
      .then(function (r) {
        return r.json();
      })
      .then(function (product) {
        var variant = (product.variants || []).find(function (v) {
          return String(v.id) === String(tier.variantId);
        });
        if (!variant) {
          console.warn("[gift-engine] Không tìm thấy biến thể quà", tier.variantId, "trong", tier.handle);
          return false;
        }
        var outOfStock =
          variant.inventory_management === "mrweb" &&
          variant.inventory_policy === "deny" &&
          variant.inventory_quantity < 1;
        return !outOfStock;
      })
      .catch(function () {
        return false;
      });

    return stockCache[key];
  }

  /** Nấc cao nhất đã đạt ngưỡng, có type=gift và còn hàng. Hết hàng thì thử nấc thấp hơn. */
  function pickTier(total, cfg) {
    var candidates = cfg.tiers
      .filter(function (t) {
        return t.enabled && t.type === "gift" && t.threshold > 0 && t.variantId;
      })
      .sort(function (a, b) {
        return b.threshold - a.threshold;
      });

    return candidates.reduce(function (chain, tier) {
      return chain.then(function (picked) {
        if (picked || tier.threshold > total) return picked;
        return checkStock(tier).then(function (inStock) {
          return inStock ? tier : null;
        });
      });
    }, Promise.resolve(null));
  }

  /** Xoá quà: /cart/change.js đặt quantity của line đã có về giá trị mới (0 để gỡ). */
  function changeQuantity(variantId, quantity) {
    return fetch("/cart/change.js", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "variantId=" + encodeURIComponent(variantId) + "&quantity=" + quantity,
    });
  }

  /**
   * Thêm quà: PHẢI dùng /cart/add.js để tạo line mới. Body theo chuẩn theme
   * (head-scripts.bwt): "quantity=1&VariantId=<id>". Nếu dùng /cart/change.js với
   * variantId chưa có trong giỏ, giỏ không đổi ⇒ reconcile lặp vô hạn (flicker).
   */
  function addGift(variantId) {
    return fetch("/cart/add.js", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
      body: "quantity=1&VariantId=" + encodeURIComponent(variantId),
    });
  }

  function refreshCartUI() {
    var cartForm = document.querySelector("cart-form");
    if (cartForm && typeof cartForm.updateCart === "function") {
      cartForm.updateCart();
    }
  }

  function reconcile(cart) {
    if (isReconciling) return;

    var cfg = readConfig();
    var knownGiftIds = allGiftVariantIds(cfg);
    if (!knownGiftIds.length) return;

    var giftsInCart = (cart.items || []).filter(function (item) {
      return knownGiftIds.indexOf(String(item.variant_id)) !== -1;
    });

    // Ngưỡng phải tính trên tổng tiền KHÔNG bao gồm quà. Nếu cộng cả giá quà,
    // một quà đặt nhầm giá > 0 sẽ tự nó vượt ngưỡng và không bao giờ bị gỡ dù
    // khách đã xoá hết sản phẩm mua thật. Quà đúng chuẩn là 0đ nên phép trừ này vô hại.
    var giftTotal = giftsInCart.reduce(function (sum, item) {
      return sum + (item.line_price || 0);
    }, 0);
    var qualifyingTotal = cart.total_price - giftTotal;

    var picked = cfg.enabled ? pickTier(qualifyingTotal, cfg) : Promise.resolve(null);

    picked.then(function (tier) {
      var targetId = tier ? String(tier.variantId) : null;

      var alreadyCorrect =
        targetId !== null &&
        giftsInCart.length === 1 &&
        String(giftsInCart[0].variant_id) === targetId &&
        giftsInCart[0].quantity === 1;

      var needsChange = targetId ? !alreadyCorrect : giftsInCart.length > 0;
      if (!needsChange) return; // ← chặn vòng lặp: lần chạy thứ 2 luôn no-op

      isReconciling = true;

      // Gỡ mọi quà không phải mục tiêu (và cả quà mục tiêu nếu số lượng sai)
      var removals = giftsInCart
        .filter(function (item) {
          return String(item.variant_id) !== targetId || item.quantity !== 1;
        })
        .map(function (item) {
          return changeQuantity(item.variant_id, 0);
        });

      Promise.all(removals)
        .then(function () {
          var stillHasTarget =
            targetId &&
            giftsInCart.some(function (item) {
              return String(item.variant_id) === targetId && item.quantity === 1;
            });
          if (!targetId || stillHasTarget) return null;
          return addGift(targetId);
        })
        .catch(function (err) {
          console.error("[gift-engine] Lỗi khi cập nhật quà tặng:", err);
        })
        .then(function () {
          isReconciling = false;
          // Await xong hết fetch mới refresh: updateCart() có early-return im lặng
          // khi window.cartLoading đang bật, gọi chồng sẽ kẹt UI ở trạng thái loading.
          refreshCartUI();
        });
    });
  }

  function init() {
    var theme = window.EGATheme;
    var configs = window.themeConfigs;
    if (!theme || !theme.subscribe || !configs) return;

    theme.subscribe(configs.cartUpdateEvent, function (data) {
      if (data && data.cart) reconcile(data.cart);
    });

    // Đồng bộ lần đầu khi tải trang (giỏ có thể đã lệch từ phiên trước)
    fetch("/cart.js")
      .then(function (r) {
        return r.json();
      })
      .then(reconcile)
      .catch(function () {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
