class RewardsBar extends HTMLElement {
  constructor() {
    super();

    this.init();
  }

  init() {
    this.itemsWrapper = this.querySelector(".reward-items");
    if (!this.itemsWrapper) return;
    const items = Array.from(
      this.itemsWrapper.querySelectorAll(".rewards-item")
    );
    const totalCart = parseInt(this.dataset.total);
    const sortedElements = items.sort((a, b) => {
      const amountA = parseInt(a.dataset.amount);
      const amountB = parseInt(b.dataset.amount);
      return amountA - amountB;
    });
    let nextReward = null;
    let currentReward = null;
    let maxAmount = parseInt(sortedElements[items.length - 1].dataset.amount);
    sortedElements.forEach((el) => {
      const amount = parseInt(el.dataset.amount);
      if (!nextReward && amount > totalCart) {
        nextReward = el;
        let price = amount - totalCart;
        let message = el.querySelector(".reward-message").textContent;
        this.querySelector(".rewards-messages").textContent = message;
        el.querySelectorAll(".rewards-icon").forEach((icon) =>
          icon.classList.remove("hidden")
        );
        el.querySelector(".rewards-icon-success").classList.add("hidden");
      }
      if (amount <= totalCart) {
        currentReward = el;
        el.querySelectorAll(".rewards-icon").forEach((icon) =>
          icon.classList.add("hidden")
        );
        el.querySelector(".rewards-icon-success").classList.remove("hidden");
      }
      let position = (amount / maxAmount) * 100;
      el.style.left = position + "%";
      el.style.setProperty(
        "--tooltip-position",
        position > 50 ? "-100px" : "0"
      );
    });
    let percent = (totalCart / maxAmount) * 100;
    if (!nextReward) {
      this.querySelector(".rewards-messages").textContent =
        this.querySelector(".rewards-success").textContent;
      percent = 100;
    }
    if (currentReward) {
      let title = currentReward.querySelector(".reward-title").textContent;
      // Nấc "Nhận mã giảm giá" hiện nút copy mã (data-coupon). Nấc "gift" tự thêm
      // sản phẩm vào giỏ nên không có mã để copy.
      let rewardType = currentReward.dataset.type || "coupon";
      let coupon = rewardType === "gift" ? "" : currentReward.dataset.coupon || "";
      let copyButton = coupon
        ? `<copy-button data-copied-text="Đã sao chép"  >
                <input type="hidden" value="${coupon}" />
                <button type="button" class=" btn leading-0 inline-flex ml-1 px-3 text-neutral-400 copy-button py-1 items-center gap-1 border border-neutral-100 rounded-sm ">
  					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
      			<span>copy</span>
      			</button>
				</copy-button>`
        : "";
      let couponHTML = `<div>Đã nhận : <span class="font-semibold">${title}</span>${copyButton}</div>`;
      this.querySelector(".rewards-coupon").innerHTML = couponHTML;
    } else {
      this.querySelector(".rewards-coupon").innerHTML = "";
    }
    percent = percent > 100 ? 100 : percent;
    this.querySelector(".rewards-percent").style.width = percent + "%";
    this.classList.remove("opacity-0");
  }
  update(cartRewards) {
    this.dataset.total = cartRewards.dataset.total;
    this.innerHTML = cartRewards.innerHTML;
    this.init();
  }
}

defineElement("rewards-bar", RewardsBar);

function debounce(fn, wait) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

class CartForm extends HTMLElement {
  constructor() {
    super();
    this.form = this.querySelector("form");
    const debouncedOnChange = debounce((event) => {
      this.onChange(event);
    }, 300);
    this.addEventListener("change", debouncedOnChange.bind(this));
    this.form.addEventListener("submit", this.onSubmit.bind(this));
    this.cartTable = this.querySelector(".cart-table");
    this.lastAddedItem = null;
  }

  connectedCallback() {
    subscribe(window.themeConfigs.productAddEvent, (e) => {
      if (e.data && e.data.id) this.lastAddedItem = e.data.id;
    });
  }
  onChange(e) {
    if (e.target.name === "Lines") {
      let input = e.target;
      let index = input.dataset.lineIndex;
      let quanity = input.value;
      this.quantityUpdate(index, quanity);
    }
    if (e.target.id == "vat") {
      let vatDrawer = document.querySelector("#cart-vat-drawer");
      if (e.target.checked) {
        vatDrawer.show();
      } else {
        vatDrawer.reset();
        vatDrawer.syncCartForm();
      }
    }
  }

  quantityUpdate(index, quanity) {
    let line = this.querySelector(`.cart-item[data-line-index="${index}"]`);
    this.classList.add("loading");
    line.classList.add("loading");
    fetch(`/cart/change?line=${index}&quantity=${quanity}`)
      .then((response) => {
        if (response.ok) {
          this.updateCart();
        } else {
          throw new Error("Đã có lỗi xảy ra");
        }
      })
      .catch((err) => {
        this.classList.remove("loading");
        line.classList.remove("loading");
        publish(window.themeConfigs.error, {
          error: err,
        });
      });
  }
  updateCartAttribute() {
    const data = serializeForm(this.form, true);
    fetch("/cart/update.js", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      },
      body: data,
    })
      .then((res) => res.json())
      .then((response) => {
        this.updateCart();
      })
      .catch((err) => {
        publish(window.themeConfigs.error, {
          error: err,
        });
      });
  }
  async updateCart() {
    this.classList.add("loading");
    if (window.cartLoading) return;
    window.cartLoading = true;
    try {
      const cart = await fetch("/cart.js");
      const cartData = await cart.json();
      const response = await fetch("/cart?view=data");
      const res = await response.text();
      document.querySelectorAll("cart-form").forEach((el) => {
        el.renderCart(res, cartData);
      });
      window.cartLoading = false;
      publish(window.themeConfigs.cartUpdateEvent, {
        cart: cartData,
        cartHtml: res,
      });
      setTimeout(() => this.classList.remove("loading"), 500);
    } catch (err) {
      window.cartLoading = false;
      this.classList.remove("loading");
      publish(window.themeConfigs.error, {
        error: err,
      });
    }
  }
  animatePrice(originalText = "0", priceElement, cartTotalElement) {
    if (priceElement && cartTotalElement) {
      // Get the formatted price string from cart total
      const formattedPrice = cartTotalElement.innerHTML;

      // Store the original text for animation
      const targetText = formattedPrice;

      // Only animate if prices are different
      if (originalText !== targetText) {
        // Extract numeric values for animation
        const extractNumber = (str) => {
          const matches = str.match(/[\d,.]+/);
          return matches ? parseFloat(matches[0].replace(/[,.]/g, "")) : 0;
        };

        const startValue = extractNumber(originalText);
        const endValue = extractNumber(targetText);

        // Get currency format from the target text
        const getCurrencyFormat = (str) => {
          return str.replace(/[\d,.]+/, "{num}");
        };

        const format = getCurrencyFormat(targetText);

        // Animation settings
        const duration = 1000; // 1 second animation
        const startTime = performance.now();

        const animate = (currentTime) => {
          const elapsedTime = currentTime - startTime;
          const progress = Math.min(elapsedTime / duration, 1);

          if (progress < 1) {
            // Calculate current value based on progress
            const currentValue =
              startValue + (endValue - startValue) * progress;

            // Format the number to match currency format
            const formattedValue = MrWeb.formatMoney(
              currentValue,
              window.themeConfigs.moneyFormat
            );

            // Update the price element
            priceElement.innerHTML = formattedValue;
            priceElement.style.opacity = 0.7 + progress * 0.3;

            requestAnimationFrame(animate);
          } else {
            // Animation complete, set the final price
            priceElement.innerHTML = cartTotalElement.innerHTML;
            priceElement.style.opacity = 1;
          }
        };

        requestAnimationFrame(animate);
      }
    }
  }
  renderCart(res, cartData) {
    let html = new DOMParser().parseFromString(res, "text/html");
    let replaceSelectors = [".cart-table", ".cart-empty", ".cart-summary"];
    let relatedProducts = html.querySelector(".cart-releated-products");
    let cartRewards = this.querySelector("rewards-bar");
    let cro = document.querySelector(".cro-btns");
    let isEmpty = html.querySelector(".is-empty");
    html.querySelectorAll(".cart-item").forEach((el, i) => {
      el.dataset.id = cartData.items[i].id;
    });
    replaceSelectors.forEach((el) => {
      if (!this.querySelector(el)) return;
      if (el == ".cart-summary") {
        const originalText =
          this.querySelector(".cart-total .price")?.innerHTML || "0";
        this.querySelector(el).innerHTML = html.querySelector(el).innerHTML;
        // this.animatePrice(originalText, this.querySelector(".cart-total .price"),html.querySelector(".cart-total .price"));
      } else {
        this.querySelector(el).innerHTML = html.querySelector(el).innerHTML;
      }
    });

    document.querySelector(".mini-cart").innerHTML =
      html.querySelector(".mini-cart").innerHTML;

    this.classList.toggle("is-empty", isEmpty);
    document
      .querySelectorAll(".cart-count")
      .forEach(
        (el) => (el.innerHTML = html.querySelector(".cart-count").innerHTML)
      );
    if (relatedProducts) {
      document.querySelectorAll(".cart-releated-products").forEach((el) => {
        if (el.dataset.query != relatedProducts.dataset.query) {
          el.dataset.query = relatedProducts.dataset.query;
          el.getProducts();
        }
      });
    }
    if (cartRewards) {
      cartRewards.update(html.querySelector("rewards-bar"));
    }
    if (cro && cro.querySelector(".cart-bottom")) {
      isEmpty ? cro.classList.add("hidden") : cro.classList.remove("hidden");
      cro.querySelector(".cart-bottom").innerHTML =
        html.querySelector(".cart-bottom").innerHTML;
    }
    if (this.lastAddedItem) {
      this.scrollToAddedItem(this.lastAddedItem);
      this.lastAddedItem = null;
    }
  }
  onSubmit(e) {
    e.preventDefault();
    window.location.href = "/checkout";
  }
  scrollToAddedItem(id) {
    if (!id) return;
    const item = this.cartTable.querySelector(`[data-id="${id}"]`);
    if (!item) return;
    item.classList.add("active");

    if (item) {
      item.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest",
      });
      setTimeout(() => {
        item.classList.remove("active");
      }, 500);
    }
  }
}

defineElement("cart-form", CartForm);

subscribe(window.themeConfigs.firstInteraction, () => {
  class RemoveCartButton extends HTMLElement {
    constructor() {
      super();
      this.addEventListener("click", (event) => {
        event.preventDefault();
        const cartForm = this.closest("cart-form");
        cartForm.quantityUpdate(this.dataset.lineIndex, 0);
      });
    }
  }
  defineElement("remove-cart-button", RemoveCartButton);

  class CartDrawer extends PortalComponent {
    constructor() {
      super();
      this.cartForm = this.querySelector("cart-form");
    }
    changeHash(open) {
      if (window.themeConfigs.mbBreakpoint.matches) {
        if (!window.location.hash == "#cart") {
          window.location.hash = open ? "#cart" : "";
        }
      }
    }
    connectedCallback() {
      if (
        window.location.hash == "#cart" &&
        window.themeConfigs.mbBreakpoint.matches
      ) {
        this.show();
      }
      subscribe(window.themeConfigs.productAddEvent, (e) => {
        if (
          e.action == "drawer" &&
          window.location.pathname != "/cart" &&
          !this.classList.contains("active")
        ) {
          setTimeout(
            () => this.show(),
            document.querySelector("quick-view.active")
              ? window.themeConfigs.defaultTransitionTime
              : 0
          );
        }
        document.querySelectorAll("quick-view").forEach((el) => el.hide());
        document.querySelectorAll("cart-form").forEach((el) => el.updateCart());
        if (e.action == "popup") {
          document.querySelector("quick-view.active")
            ? document.querySelector("quick-view.active").hide()
            : null;
          setTimeout(
            () => {
              document.querySelector("add-to-cart-popup").showPopup(e.data);
            },
            document.querySelector("quick-view.active")
              ? window.themeConfigs.defaultTransitionTime
              : 0
          );
          return;
        }
        if (e.action == "cart") {
          window.location.href = "/cart";
          return;
        }

        if (e.action == "buynow") {
          window.location.href = "/checkout";
          return;
        }

        if (window.location.pathname == "/cart") {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }
      });
    }
    hide() {
      this.changeHash(false);
      super.hide();
    }
    show(opener) {
      if (!this.inited) {
        this.cartForm.updateCart();
        this.inited = true;
      }
      this.changeHash(true);
      super.show(opener);
    }
  }

  defineElement("cart-drawer", CartDrawer);

  class VatDrawer extends PortalComponent {
    constructor() {
      super();
      this.addEventListener("change", this.onChange.bind(this));
      this.inputElements = this.querySelectorAll("[name*=attributes]");
      this.checkbox = this.querySelector(".invoice-checkbox");
      // Các ô nội dung (bỏ ô ẩn giữ cờ có/không xuất hoá đơn)
      this.dataInputs = Array.from(this.inputElements).filter(
        (el) => !el.classList.contains("invoice")
      );
      // Khách đã tự bấm vào ô tick chưa — nếu rồi thì tôn trọng lựa chọn của khách,
      // không tự động tick lại nữa (nếu không sẽ không thể tắt xuất hoá đơn)
      this.userSetChoice = false;
      this.form = this.querySelector("form");
      this.form.addEventListener("submit", this.onSubmit.bind(this));
      this.form.addEventListener("input", this.autoEnable.bind(this));
      this.querySelector("[data-vat-clear]")?.addEventListener(
        "click",
        this.onClear.bind(this)
      );
    }

    /** Có ít nhất một ô đã điền */
    hasData() {
      return this.dataInputs.some((el) => el.value.trim() !== "");
    }

    /**
     * Khách bắt đầu điền = có ý định xuất hoá đơn -> tự tick hộ để khỏi quên.
     * Chỉ làm khi khách chưa tự bấm ô tick lần nào.
     */
    autoEnable(e) {
      if (!this.checkbox) return;
      // Checkbox bắn "input" TRƯỚC "change"; không chặn ở đây thì thao tác bỏ tick
      // của khách sẽ bị tick lại ngay lập tức khi form đang có dữ liệu.
      if (e && e.target === this.checkbox) {
        this.userSetChoice = true;
        return;
      }
      if (this.userSetChoice) return;
      if (this.hasData()) this.checkbox.checked = true;
    }

    /** Xoá toàn bộ thông tin hoá đơn và tắt cờ xuất hoá đơn */
    onClear() {
      this.reset();
      this.syncCartForm();
    }
    renderError(errors, input) { }
    validate(input) {
      let errors = validateInput(input);
      if (!errors) return true;
      let wrapper = input.closest(".form-group");
      let error = wrapper.querySelector(".error");
      error.innerHTML = errors.length ? errors.filter(Boolean).join(", ") : "";
      return errors.length ? false : true;
    }
    onChange(e) {
      // Khách chủ động bật/tắt -> ngừng tự tick hộ từ đây trở đi
      if (e.target === this.checkbox) {
        this.userSetChoice = true;
        return;
      }
      this.validate(e.target);
    }
    reset() {
      this.dataInputs.forEach((el) => {
        el.value = "";
      });
      if (this.checkbox) this.checkbox.checked = false;
      const flag = this.querySelector(".invoice");
      if (flag) flag.value = "không";
      this.userSetChoice = false;
      // Dọn thông báo lỗi & trạng thái tra cứu còn sót lại
      this.querySelectorAll(".error").forEach((el) => (el.innerHTML = ""));
      const status = this.querySelector(".vat-lookup-status");
      if (status) {
        status.textContent = "";
        status.dataset.state = "";
      }
    }
    syncCartForm() {
      const cartForm = document.querySelector("cart-form");
      if (cartForm) {
        this.inputElements.forEach((el) => {
          let name = el.name;
          let input = cartForm.querySelector(`[name="${name}"]`);
          if (input) {
            input.value = el.value;
          }
        });
        cartForm.updateCartAttribute();
      }
    }
    onSubmit(e) {
      e.preventDefault();
      // Chốt lại lần cuối trước khi lưu, phòng khi khách dán dữ liệu mà không gõ
      this.autoEnable();
      let isEnabled = this.checkbox.checked;
      // Không xuất hoá đơn thì không bắt buộc điền gì cả
      if (isEnabled) {
        let isValid = Array.from(this.inputElements).map(
          this.validate.bind(this)
        );
        if (isValid.includes(false)) return;
      }
      this.querySelector(".invoice").value = isEnabled ? "có" : "không";
      if (!isEnabled) {
        //this.inputElements.forEach((el) => { el.value = '' });
      }
      this.syncCartForm();
      this.hide();
    }
  }

  defineElement("cart-vat-drawer", VatDrawer);

  class CartNote extends HTMLElement {
    constructor() {
      super();
      this.form = this.querySelector("form");
      this.form.addEventListener("submit", this.onSubmit.bind(this));
      this.note = this.querySelector('[name="note"]');
    }

    syncCartForm() {
      const cartForm = document.querySelector("cart-form");
      if (cartForm) {
        let input = cartForm.querySelector(`[name="note"]`);
        if (input) {
          input.value = this.note.value;
        }
        cartForm.updateCartAttribute();
      }
    }
    onSubmit(e) {
      e.preventDefault();
      this.syncCartForm();
      document.querySelector("#cart-note-drawer").hide();
    }
  }

  defineElement("cart-note", CartNote);

  class DatepickerInput extends HTMLElement {
    constructor() {
      super();

      this.input = this.querySelector("input");
    }
    init() {
      if (typeof Datepicker == "undefined" || this.loaded) return;
      Datepicker.locales.vi = {
        days: [
          "Chủ nhật",
          "Thứ hai",
          "Thứ ba",
          "Thứ tư",
          "Thứ năm",
          "Thứ sáu",
          "Thứ bảy",
        ],
        daysShort: ["CN", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"],
        daysMin: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"],
        months: [
          "Tháng 1",
          "Tháng 2",
          "Tháng 3",
          "Tháng 4",
          "Tháng 5",
          "Tháng 6",
          "Tháng 7",
          "Tháng 8",
          "Tháng 9",
          "Tháng 10",
          "Tháng 11",
          "Tháng 12",
        ],
        monthsShort: [
          "Th1",
          "Th2",
          "Th3",
          "Th4",
          "Th5",
          "Th6",
          "Th7",
          "Th8",
          "Th9",
          "Th10",
          "Th11",
          "Th12",
        ],
        today: "Hôm nay",
        clear: "Xóa",
        format: "dd/mm/yyyy",
      };
      const datepicker = new Datepicker(this.input, {
        // ...options
        autohide: true,

        datesDisabled: function (date, viewId, rangeEnd) {
          let isDateDisabled = true;
          // ...your evaluation logic
          let currentDate = new Date();
          if (date >= currentDate) {
            isDateDisabled = false;
          }
          return isDateDisabled;
        },
        language: "vi",
      });
      this.loaded = true;
    }
    connectedCallback() {
      this.init();

      subscribe(window.themeConfigs.firstInteraction, (e) => {
        this.init();
      });
    }
  }

  defineElement("datepicker-input", DatepickerInput);

  class CartDelivery extends HTMLElement {
    constructor() {
      super();
      this.inputElements = this.querySelectorAll("[name*=attributes]");
      this.form = this.querySelector("form");
      this.form.addEventListener("submit", this.onSubmit.bind(this));
    }

    reset() {
      this.inputElements.forEach((el) => {
        el.value = "";
      });
    }
    syncCartForm() {
      const cartForm = document.querySelector("cart-form");
      if (cartForm) {
        this.inputElements.forEach((el) => {
          let name = el.name;
          let input = cartForm.querySelector(`[name="${name}"]`);
          if (input) {
            input.value = el.value;
          }
        });
        cartForm.updateCartAttribute();
      }
    }
    onSubmit(e) {
      e.preventDefault();
      let isEnabled = this.querySelector("#delivery-enabled").checked;
      this.querySelector("#use-delivery").value = isEnabled ? "có" : "không";

      if (!this.querySelector("#delivery-date-input").value) {
        this.querySelector("#use-delivery").value = "không";
        this.querySelector("#delivery-enabled").removeAttribute("checked");
      }
      this.syncCartForm();
      document.querySelector("#cart-delivery-drawer").hide();
    }
  }

  defineElement("cart-delivery", CartDelivery);

  class AddToCartPopup extends PortalComponent {
    constructor() {
      super();
      this.closeBtn = this.querySelector(".popup-close");
      if (this.closeBtn) {
        this.closeBtn.addEventListener("click", () => this.hide());
      }
      // Đóng popup khi click ra ngoài overlay
      if (this.querySelector(".portal-overlay")) {
        this.querySelector(".portal-overlay").addEventListener("click", () =>
          this.hide()
        );
      }
      this.querySelector(".btn-cart").addEventListener("click", () =>
        this.onCartClick()
      );
    }

    onCartClick() {
      this.hide();

      if (window.location.pathname == "/cart") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });

        return;
      }
      if (window.themeConfigs.cartAction == "drawer") {
        if (document.querySelector("cart-drawer.active")) return;
        setTimeout(() => {
          document.querySelector("cart-drawer").show();
        }, window.themeConfigs.defaultTransitionTime);
      } else {
        window.location.pathname = "/cart";
      }
    }

    /**
     * Hiển thị popup với dữ liệu từ cart
     */
    showPopup(data) {
      fetch("/cart?view=data")
        .then((res) => res.text())
        .then((html) => {
          const doc = new DOMParser().parseFromString(html, "text/html");
          // Lấy sản phẩm vừa thêm (hoặc sản phẩm cuối cùng)
          // Xử lý data có thể là object hoặc array
          let variantIds = [];
          if (Array.isArray(data)) {
            variantIds = data.map(item => item.variant_id || item.id).filter(Boolean);
          } else if (typeof data === "object" && data !== null) {
            variantIds = [data.variant_id || data.id].filter(Boolean);
          }

          // Lấy tất cả cart-item có variant-id thuộc variantIds
          let items = [];
          variantIds.forEach(variantId => {
            const found = doc.querySelectorAll(`.cart-item[data-variant-id="${variantId}"]`);
            if (found.length) {
              items = items.concat(Array.from(found));
            }
          });
          if (!items.length) return;
          let body = ''
          items.forEach((item) => {
            const img = item.querySelector("img").src || "";
            let title = "";
            let variant = "";
            let url = "";
            if (Array.isArray(data)) {
              const found = data.find(i => (i.variant_id == item.dataset.variantId));
              if (found) {
                title = found.title || "";
                variant = found.variant_title || "";
                url = found.url || "";
              }
            } else if (typeof data === "object" && data !== null) {
              if (data.variant_id == item.dataset.variantId || data.id == item.dataset.variantId) {
                title = data.title || "";
                variant = data.variant_title || "";
                url = data.url || "";
              }
            }
            body += `

            <a class="popup-product-item grid grid-cols-[80px_1fr] gap-2 p-4 link" href="${url}" title="${title}">
              <img class="popup-product-img" src="${img}" alt="${title}">
              <div>
                <div class="popup-product-title font-semibold">${title}</div>
                <div class="popup-product-variant text-neutral-200 text-sm">${variant !== 'Default Title' ? variant : ''}</div>
              </div>
            </a>
            `
          });
          this.querySelector(".popup-body").innerHTML = body;

          // Tổng giá và tổng số lượng
          const totalPrice =
            doc.querySelector(".cart-total .price").textContent || "";
          const totalQuantity =
            doc.querySelector(".cart-count").textContent || "";

          this.querySelector(".popup-cart-total").textContent = totalPrice.trim();
          this.querySelector(".popup-cart-quantity").textContent =
            totalQuantity.trim();
          // Render nội dung popup

          this.show();
        });
    }
  }

  defineElement("add-to-cart-popup", AddToCartPopup);
});