/**
 * Bảng giá /bang-gia — 2 việc:
 *
 * (1) DỰNG bảng giá từ nội dung trang do merchant nhập bằng trình soạn thảo
 *     (non-tech, không gõ HTML). Editor MrWeb strip sạch class/style, chỉ giữ tag
 *     ngữ nghĩa + text, nên merchant chỉ dùng tag để "ra hiệu":
 *       - Mỗi nhóm dịch vụ = 1 <h3> (tên nhóm) + 1 <table> ngay dưới → 1 tab.
 *       - Gói nổi bật = tên gói (ô header) được định dạng <h6>.
 *       - Hàng có ô đầu "Cấp độ" / "Giá" / "Ghi chú" → gom lên đầu cột.
 *       - Hàng còn lại = tính năng (ô đầu: tên, xuống dòng = mô tả); ô giá trị
 *         nhận ✓ / ✗ / "Có" / "Không" / "v" / "x" / "-" / giá trị bất kỳ (vd "9H").
 *       - Nút "Đặt lịch" sinh tự động (data-service = tên gói).
 *     Bảng trơn này được dựng lại thành đúng markup .pricing-table__* mỗi lần tải
 *     trang → merchant mở editor sửa & lưu (class bị strip) vẫn không vỡ style.
 *
 * (2) ĐỊNH VỊ động badge "nổi bật" theo đúng tâm cột .pricing-table__head-tier--featured
 *     (không hardcode %); ẩn badge khi cột nổi bật trôi ngoài khung hoặc đè cột 1
 *     dính trái; tự cuộn tới cột nổi bật khi mở trên mobile.
 */
(function () {
  "use strict";

  /* ============================ BUILDER ============================ */

  function norm(s) { return (s == null ? "" : String(s)).replace(/\s+/g, " ").trim(); }
  /* Bỏ dấu + thường hoá để so khớp nhãn hàng bất kể hoa/thường/dấu. */
  function fold(s) {
    return norm(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0111/g, "d");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Tách nội dung 1 ô theo <br> → mảng dòng text đã trim. */
  function cellLines(cell) {
    return cell.innerHTML.split(/<br\s*\/?>/i).map(function (part) {
      var d = document.createElement("div");
      d.innerHTML = part;
      return norm(d.textContent);
    });
  }
  var YES = ["✓", "✔", "co", "yes", "y", "v", "true", "1"];
  var NO = ["✗", "✘", "x", "khong", "no", "n", "false", "0", "-", "–", "—", ""];
  /* Ô giá trị → icon tick/cross hoặc giữ nguyên text (vd "9H", "2 lớp"). */
  function valueCell(text) {
    var raw = norm(text);
    var key = fold(raw);
    if (YES.indexOf(raw) !== -1 || YES.indexOf(key) !== -1)
      return '<i class="icon icon-tick pricing-table__yes"></i>';
    if (NO.indexOf(raw) !== -1 || NO.indexOf(key) !== -1)
      return '<i class="icon icon-cross pricing-table__no"></i>';
    return esc(raw);
  }

  /* Đọc 1 <table> trơn → cấu trúc dữ liệu bảng giá. */
  function parseTable(table) {
    var rows = Array.prototype.slice.call(table.querySelectorAll("tr"));
    if (!rows.length) return null;
    var headCells = Array.prototype.slice.call(rows[0].children);
    if (headCells.length < 2) return null;

    var catLines = cellLines(headCells[0]).filter(Boolean);
    var tiers = headCells.slice(1).map(function (c) {
      return { name: norm(c.textContent), featured: !!c.querySelector("h6") };
    });

    var badges = null, prices = null, notes = null, features = [];
    rows.slice(1).forEach(function (tr) {
      var cells = Array.prototype.slice.call(tr.children);
      if (!cells.length) return;
      var head = fold(cells[0].textContent);
      var vals = cells.slice(1).map(function (c) { return norm(c.textContent); });
      if (head === "cap do") badges = vals;
      else if (head === "gia") prices = vals;
      else if (head === "ghi chu") notes = vals;
      else {
        var lines = cellLines(cells[0]).filter(Boolean);
        if (!lines.length && vals.every(function (v) { return v === ""; })) return; // hàng rỗng
        features.push({ label: lines[0] || "", desc: lines.slice(1).join(" "), values: vals });
      }
    });

    return { cat: catLines, tiers: tiers, badges: badges, prices: prices, notes: notes, features: features };
  }

  /* Sinh markup .pricing-table__* từ dữ liệu đã parse. */
  function renderTable(data, opts, tabId) {
    var n = data.tiers.length;
    var featIdx = -1;
    data.tiers.forEach(function (t, i) { if (t.featured && featIdx === -1) featIdx = i; });

    var head = '<th class="pricing-table__head-cat">'
      + '<div class="pricing-table__head-cat-name">' + esc(data.cat[0] || "") + "</div>"
      + (data.cat[1] ? '<div class="pricing-table__head-cat-sub">' + esc(data.cat[1]) + "</div>" : "")
      + "</th>";
    data.tiers.forEach(function (t, i) {
      head += '<th class="pricing-table__head-tier' + (i === featIdx ? " pricing-table__head-tier--featured" : "") + '">'
        + '<div class="pricing-table__tier-name">' + esc(t.name) + "</div>"
        + (data.badges && data.badges[i] ? '<span class="pricing-table__badge">' + esc(data.badges[i]) + "</span>" : "")
        + (data.prices && data.prices[i] ? '<div class="pricing-table__price">' + esc(data.prices[i]) + "</div>" : "")
        + (data.notes && data.notes[i] ? '<div class="pricing-table__note">' + esc(data.notes[i]) + "</div>" : "")
        + "</th>";
    });

    var body = "";
    data.features.forEach(function (f) {
      body += "<tr><th class=\"pricing-table__feat\">" + esc(f.label)
        + (f.desc ? '<div class="pricing-table__feat-desc">' + esc(f.desc) + "</div>" : "") + "</th>";
      for (var i = 0; i < n; i++) {
        body += "<td" + (i === featIdx ? ' class="is-featured"' : "") + ">" + valueCell(f.values[i] || "") + "</td>";
      }
      body += "</tr>";
    });

    if (opts.booking) {
      body += '<tr><th class="pricing-table__feat"></th>';
      for (var j = 0; j < n; j++) {
        var feat = j === featIdx;
        body += '<td class="pricing-table__cta' + (feat ? " is-featured" : "") + '">'
          + "<portal-opener>"
          + '<button type="button" data-portal="#booking-portal" data-service="' + esc(data.tiers[j].name) + '" '
          + 'class="btn ' + (feat ? "btn--primary" : "pricing-card__cta--ghost") + ' font-semibold inline-flex items-center gap-2">'
          + esc(opts.ctaText) + "</button></portal-opener></td>";
      }
      body += "</tr>";
    }

    var recommend = featIdx !== -1
      ? '<span class="pricing-table__recommend">' + esc(opts.featuredLabel) + "</span>" : "";
    return recommend
      + '<div class="pricing-table-scroll"><table class="pricing-table"><thead><tr>'
      + head + "</tr></thead><tbody>" + body + "</tbody></table></div>";
  }

  /* Dựng toàn bộ vùng bảng giá trong .pricing-page[data-pricing-source]. */
  function buildPricing() {
    var src = document.querySelector(".pricing-page[data-pricing-source]");
    if (!src || src.dataset.pricingBuilt === "1") return;

    /* Gom từng cặp (h3, table). Bỏ qua nếu không có cặp nào (fallback CSS bảng thường). */
    var groups = [], nodes = [];
    var headings = Array.prototype.slice.call(src.querySelectorAll("h3"));
    headings.forEach(function (h3) {
      var el = h3.nextElementSibling;
      while (el && el.tagName !== "TABLE" && el.tagName !== "H3") el = el.nextElementSibling;
      if (el && el.tagName === "TABLE") {
        var data = parseTable(el);
        if (data) { groups.push({ title: norm(h3.textContent), data: data }); nodes.push(h3, el); }
      }
    });
    if (!groups.length) return;

    var opts = {
      booking: src.dataset.bookingEnabled === "1",
      ctaText: src.dataset.ctaText || "Đặt lịch gói này",
      featuredLabel: src.dataset.featuredLabel || "Phổ biến nhất"
    };

    var nav = '<ul class="pricing-tabs__nav" role="tablist">';
    var panels = "";
    groups.forEach(function (g, i) {
      var id = "pricing-tab-" + (i + 1);
      nav += '<li><button type="button" class="tab-btn pricing-tabs__btn' + (i === 0 ? " active" : "")
        + '" aria-controls="' + id + '"' + (i === 0 ? ' aria-selected="true"' : "") + ">" + esc(g.title) + "</button></li>";
      panels += '<div id="' + id + '" class="tab-content pricing-table-wrap' + (i === 0 ? "" : " hidden") + '">'
        + renderTable(g.data, opts, id) + "</div>";
    });
    nav += "</ul>";

    /* Parse qua innerHTML để custom element <tabs-component> upgrade SAU khi con đã
       tồn tại (constructor cache .tab-btn). Rồi mới chèn vào DOM. */
    var tmp = document.createElement("div");
    tmp.innerHTML = '<tabs-component class="pricing-tabs">' + nav + panels + "</tabs-component>";
    var built = tmp.firstElementChild;

    nodes[0].parentNode.insertBefore(built, nodes[0]);
    nodes.forEach(function (nd) { if (nd.parentNode) nd.parentNode.removeChild(nd); });
    src.dataset.pricingBuilt = "1";
  }

  /* ======================= ĐỊNH VỊ BADGE ======================= */

  function positionBadge(wrap) {
    var badge = wrap.querySelector(".pricing-table__recommend");
    var featured = wrap.querySelector(".pricing-table__head-tier--featured");
    if (!badge) return;
    if (!featured || wrap.offsetParent === null) {
      badge.style.display = "none";
      return;
    }
    badge.style.display = "";

    var wrapRect = wrap.getBoundingClientRect();
    var featRect = featured.getBoundingClientRect();
    var center = featRect.left - wrapRect.left + featRect.width / 2;

    var half = badge.offsetWidth / 2;
    var firstCol = wrap.querySelector(".pricing-table__head-cat");
    var leftBound = 0;
    if (firstCol && getComputedStyle(firstCol).position === "sticky") {
      leftBound = firstCol.getBoundingClientRect().right - wrapRect.left;
    }
    if (center - half < leftBound || center + half > wrapRect.width) {
      badge.style.display = "none";
      return;
    }
    badge.style.left = center + "px";
  }

  function revealFeatured(wrap) {
    var scroller = wrap.querySelector(".pricing-table-scroll");
    var featured = wrap.querySelector(".pricing-table__head-tier--featured");
    if (!scroller || !featured || wrap.offsetParent === null) return;
    if (scroller.dataset.featuredRevealed === "1") return;
    if (scroller.scrollWidth <= scroller.clientWidth) return;
    scroller.dataset.featuredRevealed = "1";
    var firstCol = wrap.querySelector(".pricing-table__head-cat");
    var stickyW = firstCol && getComputedStyle(firstCol).position === "sticky" ? firstCol.offsetWidth : 0;
    var visibleW = scroller.clientWidth - stickyW;
    var target = featured.offsetLeft - stickyW - (visibleW - featured.offsetWidth) / 2;
    scroller.scrollLeft = Math.max(0, Math.min(target, scroller.scrollWidth - scroller.clientWidth));
  }

  function positionAllBadges() {
    document.querySelectorAll(".pricing-table-wrap").forEach(revealFeatured);
    document.querySelectorAll(".pricing-table-wrap").forEach(positionBadge);
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  }

  function bindScrollSync() {
    document.querySelectorAll(".pricing-table-scroll").forEach(function (scroller) {
      if (scroller.dataset.badgeSync === "1") return;
      scroller.dataset.badgeSync = "1";
      var ticking = false;
      scroller.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          ticking = false;
          var wrap = scroller.closest(".pricing-table-wrap");
          if (wrap) positionBadge(wrap);
        });
      }, { passive: true });
    });
  }

  function init() {
    buildPricing();
    bindScrollSync();
    positionAllBadges();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  window.addEventListener("resize", debounce(init, 150));

  if (window.EGATheme && typeof window.EGATheme.subscribe === "function") {
    window.EGATheme.subscribe("EGA:tab-update", function () {
      requestAnimationFrame(init);
    });
  }
})();