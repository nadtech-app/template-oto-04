class TabsComponent extends HTMLElement {
  constructor() {
    super();
    this.tabBtns = Array.from(this.querySelectorAll(".tab-btn"));
    this.tabContent = Array.from(this.querySelectorAll(".tab-content"));
    this.tabBtns.forEach((el) => {
      el.addEventListener("click", this.onTabClick.bind(this));
    });
  }

  onTabClick(e) {
    e.preventDefault && e.preventDefault();
    const target = e.currentTarget.getAttribute("aria-controls");
    this.tabBtns.forEach((el) => {
      el.classList.remove("active");
      el.ariaSelected = false;
    });
    const activeTab = this.querySelector(`#${target}`);
    this.activeTab = activeTab;
    if (activeTab) {
      activeTab.classList.remove("hidden");
      publish("EGA:tab-update", {
        target: this,
        activeTab: activeTab,
      });
    }
    this.tabContent.forEach(
      (el) => el.id !== target && el.classList.add("hidden")
    );

    e.currentTarget.classList.add("active");
    e.currentTarget.ariaSelected = true;
  }
}
defineElement("tabs-component", TabsComponent);

class PortalComponent extends HTMLElement {
  constructor() {
    super();
    this.popup = this.querySelector("dialog");
    this.inner = this.querySelectorAll(".animation");
    this.animationTime = this.dataset.animation ? 400 : 0;
    this.querySelectorAll('[id^="PortalClose-"]').forEach((el) => {
      el.addEventListener("click", this.hide.bind(this, false));
    });
    this.addEventListener("keyup", (event) => {
      if (event.code && event.code.toUpperCase() === "ESCAPE") this.hide();
    });
    if (this.querySelector(".portal-overlay")) {
      this.querySelector(".portal-overlay").addEventListener(
        "click",
        this.hide.bind(this, false)
      );
    }
  }

  connectedCallback() {
    if (this.moved) return;
    this.moved = true;
    document.body.appendChild(this);
  }

  show(opener) {
    this.openedBy = opener;
    playAnimation({
      query: this.inner,
      animation: this.dataset.animation,
      time: this.animationTime,
    });
    document.body.classList.add("overflow-hidden");
    this.popup.setAttribute("open", "");
    this.classList.add("active");
  }

  hide() {
    playAnimation({
      query: this.inner,
      animation: this.dataset.animation,
      time: this.animationTime,
      direction: "reverse",
      callback: () => {
        this.popup.removeAttribute("open");
        this.classList.remove("active");
        // Gỡ khoá scroll sau khi portal này đã bỏ .active: còn portal khác mở thì giữ khoá,
        // portal cuối cùng đóng thì luôn gỡ.
        if (!document.querySelector(".portal.active")) {
          document.body.classList.remove("overflow-hidden");
        }
        document.body.dispatchEvent(new CustomEvent("PortalClosed"));
      },
    });
  }
}
defineElement("portal-component", PortalComponent);

class PortalOpener extends HTMLElement {
  constructor() {
    super();

    this.button = this.querySelector("[data-portal]");

    if (!this.button) return;
    this.button.addEventListener("click", this.onClick.bind(this));
  }
  onClick(e) {
    e.preventDefault();
    const portal = document.querySelector(
      e.currentTarget.getAttribute("data-portal")
    );
    if (portal && portal.show) portal.show(this.button);
  }
}
defineElement("portal-opener", PortalOpener);

// Booking portal (đặt lịch hẹn): reuse PortalComponent; prefill service từ
// opener data-service; gộp các field đặt lịch vào contact[body] trước khi
// submit native form 'contact'. Email trống được điền placeholder để qua endpoint.
class BookingPortal extends PortalComponent {
  constructor() {
    super();
    this.form = this.querySelector("form");
    if (this.form) this.form.addEventListener("submit", this.onSubmit.bind(this));
    this.services = this.parseJSON("[data-booking-services]", []);
    this.fallbackBranches = this.parseJSON("[data-booking-fallback-branches]", []);
    this.serviceInput = this.querySelector('[name="booking_service"]');
    this.variantInput = this.querySelector('[name="booking_variant"]');
    this.priceInput = this.querySelector('[name="booking_price"]');
    this.serviceGrid = this.querySelector(".booking-service-grid");
    if (this.serviceGrid) this.serviceGrid.addEventListener("click", this.onServiceClick.bind(this));
    this.variantGroup = this.querySelector("[data-booking-variant-group]");
    this.variantList = this.querySelector("[data-booking-variants]");
    this.priceDisplay = this.querySelector("[data-booking-price]");
    if (this.variantList) this.variantList.addEventListener("click", this.onVariantClick.bind(this));
    this.branchSelect = this.querySelector('[name="booking_branch"]');
    this.nearestButton = this.querySelector("[data-booking-nearest]");
    this.nearestStatus = this.querySelector("[data-booking-nearest-status]");
    this.nearestList = this.querySelector("[data-booking-nearest-list]");
    if (this.nearestButton) this.nearestButton.addEventListener("click", this.findNearestStores.bind(this));
    if (this.nearestList) this.nearestList.addEventListener("change", this.onNearestChange.bind(this));
    if (this.branchSelect) this.branchSelect.addEventListener("change", this.syncNearestSelection.bind(this));
    this.branchSource = this.dataset.branchSource || "sheet";
    this._vehicleSize = "";
    this._pageVehicleSize = "";
    this._serviceStoresPromise = null;
    // Theo dõi cỡ xe (variant) đang chọn trên trang dịch vụ để prefill khi mở đặt lịch.
    try {
      window.EGATheme &&
        window.EGATheme.subscribe(window.themeConfigs.variantChanged, (e) => {
          const cv = e && e.target && e.target.currentVariant;
          if (cv && cv.title) this._pageVehicleSize = cv.title;
        });
    } catch (err) {}
  }
  connectedCallback() {
    super.connectedCallback();
    if (this.querySelector(".alert")) {
      setTimeout(() => this.show(), 50);
    }
  }
  loadBranches() {
    if (!this.branchSelect) return;
    if (this.branchSource === "manual") {
      if (this.fallbackBranches.length) this.populateFallbackBranches();
    } else if (this.dataset.spreadsheet) {
      this.loadServiceStores();
    } else if (this.fallbackBranches.length) {
      this.populateFallbackBranches();
    }
  }
  parseJSON(selector, fallback) {
    const node = this.querySelector(selector);
    if (!node) return fallback;
    try {
      return JSON.parse(node.textContent);
    } catch (err) {
      return fallback;
    }
  }
  normalized(value) {
    return String(value || "").trim().toLowerCase();
  }
  findService(value) {
    const target = this.normalized(value);
    return this.services.find((service) => this.normalized(service.name) === target);
  }
  selectService(value, preferredVariant) {
    const service = this.findService(value);
    const selectedName = service ? service.name : String(value || "").trim();
    if (this.serviceInput) this.serviceInput.value = selectedName;
    if (this.serviceGrid) {
      Array.from(this.serviceGrid.children).forEach((btn) => {
        const active = this.normalized(btn.dataset.value) === this.normalized(selectedName);
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
    this.renderVariants(service, preferredVariant);
    this.renderContext(selectedName, this._vehicleSize);
    this.renumberGroups();
  }
  onServiceClick(e) {
    const btn = e.target.closest(".booking-service-option");
    if (!btn) return;
    this.selectService(btn.dataset.value || "");
  }
  isDefaultVariant(variant) {
    const title = this.normalized(variant && variant.title);
    return !title || title === "default title" || title === "mặc định";
  }
  renderVariants(service, preferredVariant) {
    const variants = service && Array.isArray(service.variants) ? service.variants : [];
    const preferred = this.normalized(preferredVariant);
    const selected =
      variants.find((variant) => this.normalized(variant.title) === preferred && variant.available !== false) ||
      variants.find((variant) => variant.available !== false) ||
      variants[0];
    const hasDetails = Boolean(variants.length || (service && service.price_min));

    if (this.variantGroup) this.variantGroup.hidden = !hasDetails;
    if (this.variantList) {
      const hideChoices = variants.length === 0 || (variants.length === 1 && this.isDefaultVariant(variants[0]));
      this.variantList.hidden = hideChoices;
      this.variantList.innerHTML = variants
        .map((variant) => {
          const active = selected && variant.title === selected.title;
          return (
            '<button type="button" class="booking-variant-option' + (active ? " is-active" : "") +
            '" data-booking-variant="' + this.escapeHtml(variant.title) +
            '" aria-pressed="' + (active ? "true" : "false") + '"' +
            (variant.available === false ? " disabled" : "") + ">" +
            this.escapeHtml(variant.title) + "</button>"
          );
        })
        .join("");
    }

    this.setVariant(selected, service && service.price_min);
  }
  onVariantClick(e) {
    const button = e.target.closest("[data-booking-variant]");
    if (!button || button.disabled) return;
    const service = this.findService(this.serviceInput && this.serviceInput.value);
    const variant = service && service.variants.find((item) => item.title === button.dataset.bookingVariant);
    if (!variant) return;
    this.setVariant(variant, service.price_min);
    this.variantList.querySelectorAll("[data-booking-variant]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", active ? "true" : "false");
    });
    this.renderContext(this.serviceInput && this.serviceInput.value, this._vehicleSize);
  }
  setVariant(variant, fallbackPrice) {
    this._vehicleSize = variant && !this.isDefaultVariant(variant) ? variant.title : "";
    const price = (variant && variant.price) || fallbackPrice || "";
    if (this.variantInput) this.variantInput.value = (variant && variant.title) || "";
    if (this.priceInput) this.priceInput.value = price;
    if (this.priceDisplay) {
      this.priceDisplay.textContent = price ? "Giá tham khảo: " + price : "";
      this.priceDisplay.hidden = !price;
    }
  }
  escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  setNearestStatus(message, tone) {
    if (!this.nearestStatus) return;
    this.nearestStatus.textContent = message || "";
    this.nearestStatus.hidden = !message;
    this.nearestStatus.dataset.tone = tone || "info";
  }
  branchValue(store) {
    return store.name + (store.address ? " — " + store.address : "");
  }
  populateBranches(stores) {
    if (!this.branchSelect) return;
    const current = this.branchSelect.value;
    this.branchSelect.innerHTML = '<option value="">-- Chọn chi nhánh --</option>';
    stores.forEach((store) => {
      const option = document.createElement("option");
      option.value = this.branchValue(store);
      option.textContent = this.branchValue(store);
      this.branchSelect.appendChild(option);
    });
    if (Array.from(this.branchSelect.options).some((option) => option.value === current)) {
      this.branchSelect.value = current;
    }
  }
  populateFallbackBranches() {
    this.populateBranches(this.fallbackBranches.map((name) => ({ name, address: "" })));
  }
  filterServiceStores(stores) {
    // store_locator_service_type có thể là DANH SÁCH loại phân tách dấu phẩy
    // (vd "service, detailing, ceramic") → hiện chi nhánh có "loại cửa hàng"
    // khớp BẤT KỲ giá trị nào trong danh sách. Để trống = hiện tất cả chi nhánh.
    const types = this.normalized(this.dataset.serviceType)
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (!types.length) return stores;
    return stores.filter((store) => types.indexOf(this.normalized(store.type)) !== -1);
  }
  loadServiceStores() {
    if (this._serviceStoresPromise) return this._serviceStoresPromise;
    const SL = window.EGAStoreLocator;
    const sheet = this.dataset.spreadsheet;
    if (!SL || !sheet) {
      this.populateFallbackBranches();
      this.setNearestStatus("Chưa tải được danh sách chi nhánh dịch vụ. Bạn vẫn có thể gửi yêu cầu đặt lịch.", "warn");
      this._serviceStoresPromise = Promise.resolve([]);
      return this._serviceStoresPromise;
    }

    this._serviceStoresPromise = SL.fetchStores(sheet)
      .then((stores) => {
        const filtered = this.filterServiceStores(stores);
        if (!filtered.length) throw new Error("Chưa có chi nhánh phù hợp loại cửa hàng dịch vụ.");
        this.populateBranches(filtered);
        this.setNearestStatus("", "info");
        return filtered;
      })
      .catch((err) => {
        this.populateFallbackBranches();
        const suffix = this.fallbackBranches.length ? " Đang dùng danh sách dự phòng." : " Bạn vẫn có thể gửi yêu cầu đặt lịch.";
        this.setNearestStatus((err && err.message ? err.message : "Không tải được danh sách chi nhánh dịch vụ.") + suffix, "warn");
        return [];
      });
    return this._serviceStoresPromise;
  }
  setBranch(value) {
    if (!this.branchSelect) return;
    let option = Array.from(this.branchSelect.options).find((item) => item.value === value);
    if (!option && value) {
      option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      option.dataset.nearestStoreOption = "";
      this.branchSelect.appendChild(option);
    }
    this.branchSelect.value = value || "";
  }
  onNearestChange(e) {
    const radio = e.target.closest('[name="booking_nearest_branch"]');
    if (radio) this.setBranch(radio.value);
  }
  syncNearestSelection() {
    if (!this.nearestList || !this.branchSelect) return;
    this.nearestList.querySelectorAll('[name="booking_nearest_branch"]').forEach((radio) => {
      radio.checked = radio.value === this.branchSelect.value;
    });
  }
  renderNearestStores(stores) {
    if (!this.nearestList || !stores.length || !window.EGAStoreLocator) return;
    const SL = window.EGAStoreLocator;
    const esc = SL.escapeHtml;
    this.nearestList.innerHTML = stores
      .map((store, index) => {
        const value = store.name + (store.address ? " — " + store.address : "");
        return (
          '<div class="booking-nearest-card">' +
          '<label class="booking-nearest-choice" for="booking-nearest-' + index + '">' +
          '<input id="booking-nearest-' + index + '" type="radio" name="booking_nearest_branch" value="' + esc(value) + '"' + (index === 0 ? " checked" : "") + ">" +
          '<span class="booking-nearest-copy"><strong>' + esc(store.name) + "</strong>" +
          (store.address ? "<small>" + esc(store.address) + "</small>" : "") + "</span>" +
          '<span class="booking-nearest-distance">Cách ' + store.distance.toFixed(1) + " km</span>" +
          "</label>" +
          '<a class="booking-nearest-directions" href="' + esc(SL.directionsUrl(store)) + '" target="_blank" rel="noopener">Chỉ đường</a>' +
          "</div>"
        );
      })
      .join("");
    this.nearestList.hidden = false;
    const first = this.nearestList.querySelector('[name="booking_nearest_branch"]');
    if (first) this.setBranch(first.value);
  }
  findNearestStores() {
    const SL = window.EGAStoreLocator;
    if (!this.dataset.spreadsheet) {
      this.setNearestStatus("Chưa có dữ liệu showroom. Bạn vẫn có thể chọn chi nhánh thủ công.", "warn");
      return;
    }
    if (!SL) {
      this.setNearestStatus("Chưa thể tải công cụ định vị. Bạn vẫn có thể chọn chi nhánh thủ công.", "warn");
      return;
    }

    this.nearestButton.disabled = true;
    this.nearestButton.classList.add("is-loading");
    this.setNearestStatus("Đang xác định vị trí của bạn…", "info");

    return Promise.all([SL.getPosition(10000), this.loadServiceStores()])
      .then(([origin, stores]) => ({ origin, stores }))
      .then(({ origin, stores }) => {
        const nearest = SL.sortByDistance(stores, origin).filter((store) => store.distance != null);
        if (!nearest.length) throw new Error("Chưa có showroom đủ dữ liệu toạ độ để tính khoảng cách.");
        this.renderNearestStores(nearest);
        this.setNearestStatus("Đã tìm thấy showroom gần bạn và chọn showroom gần nhất.", "success");
      })
      .catch((err) => {
        const messages = {
          denied: "Bạn đã từ chối quyền định vị. Bạn vẫn có thể chọn chi nhánh thủ công.",
          unsupported: "Trình duyệt không hỗ trợ định vị. Bạn vẫn có thể chọn chi nhánh thủ công.",
          unavailable: "Không lấy được vị trí của bạn. Bạn vẫn có thể chọn chi nhánh thủ công.",
        };
        this.setNearestStatus(messages[err && err.code] || err.message || messages.unavailable, "warn");
      })
      .finally(() => {
        this.nearestButton.disabled = false;
        this.nearestButton.classList.remove("is-loading");
      });
  }
  show(opener) {
    super.show(opener);
    const service = opener && opener.dataset ? opener.dataset.service : "";
    // Cỡ xe: ưu tiên variant đang chọn (live), fallback data-variant lúc render.
    const openerVariant = opener && opener.dataset ? opener.dataset.variant : "";
    const preferredVariant = this._pageVehicleSize || openerVariant || "";
    const selectedService = service || (this.serviceInput && this.serviceInput.value) || (this.services[0] && this.services[0].name) || "";
    if (selectedService) this.selectService(selectedService, preferredVariant);
    // Đang ở trang dịch vụ (có sẵn service) → ẩn bước "Chọn dịch vụ", chỉ hiện chip context.
    const svcGroup = this.querySelector(".booking-group--service");
    if (svcGroup) {
      if (service) svcGroup.setAttribute("hidden", "");
      else svcGroup.removeAttribute("hidden");
    }
    this.renumberGroups();
    this.renderContext(selectedService, this._vehicleSize);
    this.loadBranches();
    const alert = this.querySelector(".alert");
    if (alert) {
      setTimeout(() => alert.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    } else {
      const firstInput = this.querySelector('[name="contact[Name]"]');
      if (firstInput) setTimeout(() => firstInput.focus(), 50);
    }
  }
  renumberGroups() {
    const nums = this.querySelectorAll(".booking-group:not([hidden]) .booking-group-num");
    nums.forEach((el, i) => { el.textContent = i + 1; });
  }
  renderContext(service, vehicle) {
    const box = this.querySelector(".booking-context");
    if (!box) return;
    // Sau khi gửi thành công không hiện dịch vụ/cỡ xe: dòng này lấy theo biến thể đang chọn ở trang, không phải lựa chọn lúc đặt lịch
    if (!service && !vehicle || this.querySelector(".alert.text-success")) {
      box.setAttribute("hidden", "");
      box.innerHTML = "";
      return;
    }
    const parts = [];
    if (service) parts.push('<b>' + this.escapeHtml(service) + '</b>');
    if (vehicle) parts.push(this.escapeHtml(vehicle));
    box.innerHTML = '<i class="icon icon-calendar"></i><span>' + parts.join(" · ") + "</span>";
    box.removeAttribute("hidden");
  }
  onSubmit() {
    const val = (name) => {
      const el = this.querySelector(`[name="${name}"]`);
      return el && el.value ? el.value.trim() : "";
    };
    const fields = [
      ["Dịch vụ", val("booking_service")],
      ["Cỡ xe", val("booking_variant")],
      ["Giá tham khảo", val("booking_price")],
      ["Chi nhánh", val("booking_branch")],
      ["Ngày hẹn", val("booking_date")],
      ["Khung giờ", val("booking_time")],
      ["Ghi chú", val("booking_note")],
    ].filter(([, v]) => v);
    // Mỗi mục là 1 field contact[...] riêng => email hiện thành từng dòng có nhãn
    // (giống Họ tên/Email/Phone), thay vì gộp 1 ô bị MrWeb escape mất xuống dòng.
    fields.forEach(([label, value]) => {
      const key = `contact[${label}]`;
      let input = this.querySelector(`input[name="${key}"]`);
      if (!input) {
        input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        this.form.appendChild(input);
      }
      input.value = value;
    });
    const body = this.querySelector('[name="contact[body]"]');
    if (body) body.value = "[Đặt lịch]";
    const email = this.querySelector('[name="contact[email]"]');
    if (email && !email.value) email.value = "booking@" + window.location.hostname;
  }
}
defineElement("booking-portal", BookingPortal);

// Reveal-on-scroll: thêm class .is-visible khi phần tử vào viewport (dùng cho
// process steps, before/after... — reusable). Fallback: hiện ngay nếu không hỗ trợ IO.
class RevealOnScroll extends HTMLElement {
  connectedCallback() {
    if (!("IntersectionObserver" in window)) {
      this.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(this);
  }
}
defineElement("reveal-on-scroll", RevealOnScroll);

// Before/After: slider kéo tay so sánh ảnh trước/sau. Range input làm nền (a11y +
// fallback), thêm kéo trực tiếp bằng pointer. Cập nhật biến CSS --pos (%).
class BeforeAfter extends HTMLElement {
  constructor() {
    super();
    this.range = this.querySelector(".before-after__range");
    this.handleZone = this.querySelector(".before-after__frame") || this;
    this._onRange = this.onRange.bind(this);
    this._onDown = this.onDown.bind(this);
    this._onMove = this.onMove.bind(this);
    this._onUp = this.onUp.bind(this);
  }
  connectedCallback() {
    if (this.range) this.range.addEventListener("input", this._onRange);
    this.handleZone.addEventListener("pointerdown", this._onDown);
    this.setPos(this.range ? this.range.value : 50);
  }
  disconnectedCallback() {
    if (this.range) this.range.removeEventListener("input", this._onRange);
    this.handleZone.removeEventListener("pointerdown", this._onDown);
    window.removeEventListener("pointermove", this._onMove);
    window.removeEventListener("pointerup", this._onUp);
  }
  setPos(p) {
    const v = Math.max(0, Math.min(100, p));
    this.style.setProperty("--pos", v + "%");
    if (this.range && Number(this.range.value) !== v) this.range.value = v;
  }
  onRange(e) { this.setPos(Number(e.target.value)); }
  posFromEvent(e) {
    const rect = this.handleZone.getBoundingClientRect();
    return ((e.clientX - rect.left) / rect.width) * 100;
  }
  onDown(e) {
    this._dragging = true;
    this.classList.add("is-dragging");
    this.setPos(this.posFromEvent(e));
    window.addEventListener("pointermove", this._onMove);
    window.addEventListener("pointerup", this._onUp);
  }
  onMove(e) { if (this._dragging) this.setPos(this.posFromEvent(e)); }
  onUp() {
    this._dragging = false;
    this.classList.remove("is-dragging");
    window.removeEventListener("pointermove", this._onMove);
    window.removeEventListener("pointerup", this._onUp);
  }
}
defineElement("before-after", BeforeAfter);

// load after interaction
subscribe(window.themeConfigs.firstInteraction, () => {
  class SlideShow extends HTMLElement {
    constructor() {
      super();
      this.slider = this.querySelector("carousel-slider");
    }
    connectedCallback() {
      if (window.themeConfigs.headerTransparentEnabled) {
        if ("IntersectionObserver" in window) {
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  document
                    .querySelector("header")
                    .classList.add("header-transparent");
                } else {
                  document
                    .querySelector("header")
                    .classList.remove("header-transparent");
                }
              });
            },
            {
              threshold: 0.1, // Có thể điều chỉnh ngưỡng tùy ý
            }
          );
          observer.observe(this);
          this._observer = observer;
        }
      }
      if (!this.slider) return;
      const media = window.themeConfigs.mbBreakpoint;
      media.addEventListener("change", this.onSlideChange.bind(this));
      this.onSlideChange();
      this.querySelectorAll("carousel-slider  img").forEach((img) => {
        img.removeAttribute("loading");
      });
    }

    onSlideChange() {
    }
  }
  defineElement("slideshow-component", SlideShow);
  class CopyButton extends HTMLElement {
    constructor() {
      super();
      this.copyBtn = this.querySelector(".copy-button");
      this.input = this.querySelector("input");
      this.copyBtn.addEventListener("click", this.copyToClipboard.bind(this));
      this.addEventListener("click", (e) => e.stopPropagation());
    }
    copyToClipboard(e) {
      e.stopPropagation();
      if (this.copyBtn.hasAttribute("disabled") || this.classList.contains("copied")) return;
      navigator.clipboard.writeText(this.input.value).then(() => {
        this.classList.add("copied");
        const textSpan = this.copyBtn.querySelector("span");
        const textBeforeCopy = textSpan ? textSpan.textContent : this.copyBtn.textContent;
        if (textSpan) {
          textSpan.textContent = "Đã sao chép";
        } else {
          this.copyBtn.textContent = "Đã sao chép";
        }
        setTimeout(() => {
          if (textSpan) {
            textSpan.textContent = textBeforeCopy;
          } else {
            this.copyBtn.textContent = textBeforeCopy;
          }
          this.classList.remove("copied");
        }, 3000);
      });
    }
  }
  defineElement("copy-button", CopyButton);

  class QuantityInput extends HTMLElement {
    constructor() {
      super();
      this.input = this.querySelector("input");
      this.changeEvent = new Event("change", { bubbles: true });

      this.input.addEventListener("input", this.onInputChange.bind(this));
      this.querySelectorAll("button").forEach((button) =>
        button.addEventListener("click", this.onButtonClick.bind(this))
      );
    }

    quantityUpdateUnsubscriber = undefined;

    connectedCallback() {
      this.validateQtyRules();
      this.quantityUpdateUnsubscriber = subscribe(
        window.themeConfigs.quantityUpdate,
        this.validateQtyRules.bind(this)
      );
    }

    disconnectedCallback() {
      if (this.quantityUpdateUnsubscriber) {
        this.quantityUpdateUnsubscriber();
      }
    }

    onInputChange(event) {
      this.validateQtyRules();
    }

    onButtonClick(event) {
      event.preventDefault();
      const previousValue = this.input.value;
      event.currentTarget.name === "plus"
        ? this.input.stepUp()
        : this.input.stepDown();
      if (previousValue !== this.input.value)
        this.input.dispatchEvent(this.changeEvent);
    }

    validateQtyRules() {
      const value = parseInt(this.input.value);
      if (this.input.min) {
        const min = parseInt(this.input.min);
        const buttonMinus = this.querySelector("[name='minus']");
        buttonMinus.classList.toggle("disabled", value <= min);
        if (value < min) {
          this.input.value = this.input.min;
        }
      }
      if (this.input.max) {
        const max = parseInt(this.input.max);
        const buttonPlus = this.querySelector("[name='plus']");
        buttonPlus.classList.toggle("disabled", value >= max);
        if (value > max) {
          this.input.value = max;
        }
      }

      if (this.input.value.length > 3) {
        this.input.value = this.input.value.substring(0, 2);
      }
    }
  }
  defineElement("quantity-input", QuantityInput);
  class MenuDrawer extends PortalComponent {
    constructor() {
      super();
      this.loadMenu();
    }

    loadMenu() {
      this.querySelectorAll("[data-toggle-submenu]").forEach((el) =>
        el.addEventListener("click", this.toggleSubmenu.bind(this))
      );
    }
    toggleSubmenu(e) {
      e.preventDefault();
      e.stopPropagation();

      const { currentTarget } = e;
      const menuItem = currentTarget.closest(".menu-item");
      const media = window.themeConfigs.lgBreakpoint;

      if (menuItem && media.matches) {
        const submenuElements = menuItem.querySelectorAll(".submenu");
        const isMenuActive = menuItem.classList.contains("menu-active");
        !isMenuActive && menuItem.classList.add("menu-active");
        playAnimation({
          query: submenuElements,
          animation: "slide-in-left",
          time: 400,
          direction: !isMenuActive ? "normal" : "reverse",
          callback: () => {
            if (isMenuActive) {
              menuItem.classList.remove("menu-active");
            }
          },
        });
      }
    }
  }
  defineElement("menu-drawer", MenuDrawer);

  class QuickSearch extends HTMLElement {
    constructor() {
      super();

      this.searchResult = this.querySelector(".search-result");
      this.input = this.querySelector('[name="query"]');
      this.collectionOptions = this.querySelector(".collection-options");
      this.collectionId = this.collectionOptions
        ? this.collectionOptions.value
        : "";
      this.query = "";
      this.storageKey = window.themeConfigs.searchStorage;
      this.input.addEventListener("input", (e) => {
        setTimeout(() => {
          this.onChange(e);
        }, 500);
      });
      this.collectionOptions &&
        this.collectionOptions.addEventListener(
          "change",
          this.onOptionSelect.bind(this)
        );
      this.querySelector("form").addEventListener(
        "submit",
        this.onSubmit.bind(this)
      );
      this.renderHistory();
    }
    connectedCallback() {
      this.changePosition();
    }
    changePosition() {
      let searchDrawer = document.querySelector("#search-drawer .search-bar");
      let currentPositon = document.querySelector("header .search-bar");
      if (!document.querySelector("#search-drawer .quick-search")) {
        let clone = this.cloneNode(true);
        searchDrawer.appendChild(clone);
      }
    }

    onSubmit(e) {
      if (this.collectionId) {
        e.preventDefault();
        let url = `/search?query=collections:${this.collectionId} AND name:("${this.query}")`;
        window.location.href = url;
      }
      this.addHistory();
    }
    onOptionSelect(e) {
      this.collectionId = e.currentTarget.value;
      this.onChange(this.query);
    }
    onChange(e) {
      let value = e.target ? e.target.value.trim() : e;
      if (e.target && this.query == value) return;

      this.query = value;
      if (!this.query) {
        this.searchResult.innerHTML = "";
        this.classList.remove("loading", "loaded");
        return;
      }
      if (!this.searchResult) return;
      this.classList.add("loading");
      let url = `/search?query=${this.query}&type=product&view=quick-search`;
      if (this.collectionId) {
        url = `/search?query=collections:${this.collectionId} AND name:("${this.query}")&view=quick-search`;
      }
      fetch(url)
        .then((response) => response.text())
        .then((res) => {
          if (this.searchResult.innerHTML != res) {
            this.searchResult.innerHTML = res.replace("[query]", this.query);
          }
          this.classList.remove("loading");
          this.classList.add("loaded");
        })
        .catch((e) => {
          this.classList.remove("loading");
        });
    }
    getHistory() {
      return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    }
    removeHistory(e) {
      e.stopPropagation();
      e.preventDefault();
      let history = this.getHistory();
      let removeText = e.currentTarget.dataset.remove;
      history = history.filter((key) => key != removeText);
      if (!history.length) localStorage.removeItem(this.storageKey);
      localStorage.setItem(this.storageKey, JSON.stringify(history));
      this.renderHistory();
    }
    renderHistory() {
      let history = this.getHistory();
      let historyList = history.slice(0, 5).map((keyword) => {
        return `<a class="search-history-item cursor-pointer py-2 flex items-center gap-2 px-2 hover:bg-neutral-50 rounded-sm  " href="/search?query=${keyword}&type=product" data-text="${keyword}">
			  <i class="icon icon-search-history text-h6 text-neutral-100"></i>
			  <span>${keyword}</span>
			  <button data-remove="${keyword}" class="ml-auto opacity-50 hover:opacity-100" aria-label="Xóa"><i class="icon icon-cross text-h6 text-neutral-200"></i></button>
			</a>`;
      });
      if (!this.querySelector(".search-history-list")) return;
      this.querySelector(".search-history-list").innerHTML =
        historyList.join("");
      this.querySelectorAll("[data-remove]").forEach((el) =>
        el.addEventListener("click", this.removeHistory.bind(this))
      );
    }

    addHistory() {
      if (!this.query) return;
      let history = this.getHistory();
      history = history.filter((key) => key != this.query);
      history.unshift(this.query);
      history = history.slice(0, 5);
      localStorage.setItem(this.storageKey, JSON.stringify(history));
      this.renderHistory();
    }
  }

  defineElement("quick-search", QuickSearch);

  class TabsSection extends TabsComponent {
    constructor() {
      super();
    }
    connectedCallback() {
      this.activeTab = this.querySelector(".tab-btn.active");
      if (this.activeTab) {
        this.onTabClick({ currentTarget: this.activeTab });
      }
    }
    async getContent(contentUrl, tab) {
      if (!contentUrl && !tab) return;
      if (tab.classList.contains("loaded")) return;
      tab.classList.add("loading");
      const response = await fetch(contentUrl);
      const res = await response.text();
      tab.classList.remove("loading");
      tab.classList.add("loaded");
      const html = new DOMParser().parseFromString(res, "text/html");
      const limit = parseInt(tab.dataset.limit);
      const itemSelector = this.dataset.type;
      if (itemSelector && html.querySelector(itemSelector)) {
        const cardProducts = Array.from(
          html.querySelectorAll(itemSelector)
        ).slice(0, limit);
        const tabContent = document.createElement("Div");
        tab.querySelector(".tab-content-inner").innerHTML = "";
        setTimeout(() => {
          cardProducts.forEach((card) => {
            tab.querySelector(".tab-content-inner").appendChild(card);
          });
          publish("EGA:product-loaded", {
            data: html,
          });
        }, 200);
      } else {
        tab.querySelector(".tab-content-inner").innerHTML =
          html.querySelector(".data")?.innerHTML || "";
      }
    }
    onTabClick(e) {
      super.onTabClick(e);
      const { url, contentUrl } = this.activeTab.dataset || "";
      this.querySelectorAll(".tab-url").forEach((el) => {
        el.href = url;
      });
      if (contentUrl) {
        this.getContent(contentUrl, this.activeTab);
      }
    }
  }
  defineElement("tabs-section", TabsSection);

  class PromoPopup extends PortalComponent {
    constructor() {
      super();
      this.storageKey = "egaPromoPopupLast"; // timestamp lần hiện gần nhất (localStorage)
      this.trigger = this.dataset.trigger || "timer"; // timer | scroll | exit | first
      this.delay = (parseInt(this.dataset.delay, 10) || 3) * 1000;
      this.scrollPct = parseInt(this.dataset.scroll, 10) || 40;
      this.reshowMs = (parseFloat(this.dataset.reshowHours) || 24) * 3600 * 1000;
      this._shown = false;
    }
    read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    write(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    // Đủ điều kiện hiện: đã quá hạn chờ hiện lại (reshow)
    eligible() {
      const last = parseInt(this.read(this.storageKey), 10) || 0;
      return Date.now() - last >= this.reshowMs;
    }
    showOnce() {
      if (this._shown) return;
      // Không chen ngang chuỗi modal của user (quickview / đặt lịch / giỏ hàng):
      // popup tự bật đè lên rồi không bấm đóng được => body kẹt class overflow-hidden.
      // Chờ portal kia đóng rồi thử lại, KHÔNG ghi storageKey (chưa thực sự hiện).
      if (document.querySelector(".portal.active")) {
        this.waitForPortalClose();
        return;
      }
      this._shown = true;
      this.write(this.storageKey, Date.now());
      this.show();
      this.cleanup();
    }
    waitForPortalClose() {
      if (this._onPortalClosed) return;
      this._onPortalClosed = () => {
        // PortalClosed phát TRƯỚC khi portal gỡ class .active → đợi 1 nhịp rồi mới đo lại
        setTimeout(() => {
          if (this._shown) return;
          if (document.querySelector(".portal.active")) return;
          document.body.removeEventListener("PortalClosed", this._onPortalClosed);
          this._onPortalClosed = null;
          this.showOnce();
        }, 500);
      };
      document.body.addEventListener("PortalClosed", this._onPortalClosed);
    }
    cleanup() {
      if (this._timer) clearTimeout(this._timer);
      if (this._onScroll) window.removeEventListener("scroll", this._onScroll);
      if (this._onExit) document.removeEventListener("mouseout", this._onExit);
      if (this._onPortalClosed) {
        document.body.removeEventListener("PortalClosed", this._onPortalClosed);
        this._onPortalClosed = null;
      }
    }
    connectedCallback() {
      if (!this.eligible()) return;
      if (this.trigger === "first") {
        this._timer = setTimeout(() => this.showOnce(), 300);
      } else if (this.trigger === "scroll") {
        this._onScroll = () => {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          if (h > 0 && (window.scrollY / h) * 100 >= this.scrollPct) this.showOnce();
        };
        window.addEventListener("scroll", this._onScroll, { passive: true });
      } else if (this.trigger === "exit") {
        // exit-intent (desktop); mobile không có mouseout → fallback timer
        this._onExit = (e) => { if (e.clientY <= 10 && !e.relatedTarget) this.showOnce(); };
        document.addEventListener("mouseout", this._onExit);
        if (window.matchMedia && window.matchMedia("(max-width: 767px)").matches) {
          this._timer = setTimeout(() => this.showOnce(), Math.max(this.delay, 5000));
        }
      } else {
        // timer (mặc định)
        this._timer = setTimeout(() => this.showOnce(), this.delay);
      }
    }
  }

  defineElement("promo-popup", PromoPopup);

  class VideoReview extends HTMLElement {
    constructor() {
      super();
      this.videos = this.querySelectorAll(".review-video__item");
      this.videos.forEach((el) => {
        el.addEventListener("click", () => {
          this.lightbox(el);
        });
      });
    }
    lightbox(el) {
      let index = parseInt(el.dataset.index) + 1;
      let activeIndex = parseInt(el.dataset.index); // video được click (0-based)
      if (!Spotlight) return;
      let imageList = Array.from(this.videos).map((el) => {
        if (el.dataset.video) {
          let src = el.dataset.video;
          return {
            media: "video",
            "src-webm": src,
            "src-ogg": src,
            "src-mp4": src,
            poster: el.querySelector("img").src,
            autoplay: true,
            muted: true,
            preload: true,
            controls: true,
            inline: true,
          };
        }
        if (el.dataset.videoUrl) {
          let src = el.dataset.videoUrl;
          let videoId = this.getYouTubeVideoId(src);
          if (videoId) {
            let url = `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1`;
            let type =
              src.indexOf("youtube.com/shorts/") !== -1 ? "sort" : "video";
            return {
              media: "node",
              src: (function () {
                const iframe = document.createElement("iframe");
                iframe.allow =
                  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
                if (type == "sort") {
                  iframe.classList.add(
                    "max-w-[375px]",
                    "w-full",
                    "aspect-[9/16]",
                    "iframe",
                    "container"
                  );
                } else {
                  iframe.classList.add("aspect-video", "iframe", "container");
                }
                iframe.dataset.src = url;
                // Lazy: chỉ load video đang mở; video khác load khi chuyển tới
                // (onchange) — tránh nhúng nhiều iframe cùng lúc gây kẹt/không phát.
                if (parseInt(el.dataset.index) === activeIndex) iframe.src = url;
                iframe.wdith = 560;
                iframe.height = 315;
                iframe.setAttribute("frameborder", "0");
                iframe.setAttribute("autoplay", "");
                iframe.setAttribute("controls", "");
                iframe.setAttribute("playsinline", "");
                iframe.setAttribute("allowfullscreen", "");
                return iframe;
              })(),
            };
          }
        }
      });
      Spotlight.show(imageList.filter(Boolean), {
        onchange: function (index, options) {
          let slide = index - 1;
          if (
            options.media == "node" &&
            options.src.classList.contains("iframe")
          ) {
            options.src.src = options.src.dataset.src;
          }
        },
      });
      Spotlight.goto(index);
    }
    connectedCallback() {
      // Add your custom logic here
    }
    getYouTubeVideoId(url) {
      let videoId = "";
      // Extract video ID from different YouTube URL formats
      if (url.indexOf("youtube.com/watch?v=") !== -1) {
        // Example: https://www.youtube.com/watch?v=VIDEO_ID
        let match = url.match(/youtube\.com\/watch\?v=([^&]+)/);
        if (match) {
          videoId = match[1];
        }
      } else if (url.indexOf("youtu.be/") !== -1) {
        // Example: https://youtu.be/VIDEO_ID
        let match = url.match(/youtu\.be\/([^&]+)/);
        if (match) {
          videoId = match[1];
        }
      } else if (url.indexOf("youtube.com/embed/") !== -1) {
        // Example: https://www.youtube.com/embed/VIDEO_ID
        let match = url.match(/youtube\.com\/embed\/([^&]+)/);
        if (match) {
          videoId = match[1];
        }
      } else if (url.indexOf("youtube.com/shorts/") !== -1) {
        // Example: https://www.youtube.com/shorts/VIDEO_ID
        let match = url.match(/youtube\.com\/shorts\/([^&]+)/);
        if (match) {
          videoId = match[1];
        }
      }
      if (videoId.indexOf("?") !== -1) {
        videoId = videoId.split("?")[0];
      }

      return videoId;
    }
  }

  defineElement("video-review", VideoReview);
  class SectionAjax extends HTMLElement {
    constructor() {
      super();
      this.section = this.dataset.section;
      this.loadContent();
    }
    async loadContent() {
      if (!this.section) return;
      let url = `/search?q=${this.section}&view=section`;
      if (!url) return;
      const response = await fetch(url);
      const res = await response.text();
      if (res) {
        this.innerHTML = res;
      }
    }
  }
  defineElement("section-ajax", SectionAjax);
});
class ExpandableContent extends HTMLElement {
  constructor() {
    super();
    this.isExpanded = false;
    this.container = this.querySelector(".expandable-content");
    this.maxHeight = parseInt(this.getAttribute("max-height") || 200);
  }

  toggleHeight() {
    this.isExpanded = !this.isExpanded;
    const buttonText = this.isExpanded
      ? 'Thu gọn <i class="icon icon-carret-up"></i>'
      : 'Xem thêm <i class="icon icon-carret-down"></i>';
    this.button.innerHTML = buttonText;

    if (this.isExpanded) {
      this.contentElement.style.maxHeight = "none";
      this.container.classList.add("show-all");
    } else {
      this.contentElement.style.maxHeight = this.maxHeight + "px";
      this.container.classList.remove("show-all");
    }
  }
  init() {
    this.contentElement = this.querySelector(".content");
    const contentHeight = this.contentElement.scrollHeight;
    const button = document.createElement("button");
    this.button = button;
    this.isExpanded = false;
    if (isNaN(this.maxHeight)) {
      this.container.classList.add("show-all");
      return;
    }
    button.innerHTML = 'Xem thêm <i class="icon icon-carret-down"></i>';
    button.addEventListener("click", this.toggleHeight.bind(this));
    button.classList.add("btn", "btn-showmore", "btn--secondary");
    if (this.querySelector(".btn-showmore")) {
      this.querySelector(".btn-showmore").remove();
    }
    this.appendChild(button);
    if (this.maxHeight < 0 || contentHeight < this.maxHeight) {
      this.button.style.display = "none";
      this.container.classList.add("show-all");
    } else {
      this.container.classList.remove("show-all");
      this.button.style.display = "flex";
      this.contentElement.style.maxHeight = this.maxHeight + "px";
    }
  }
  connectedCallback() {
    this.init();
    subscribe("EGA:tab-update", (e) => {
      if (
        e.activeTab &&
        e.activeTab.querySelector("expandable-content") == this
      ) {
        this.init();
      }
    });
  }
}
defineElement("expandable-content", ExpandableContent);

class ErrorPopup extends PortalComponent {
  constructor() {
    super();
    this.errorList = [];
  }
  connectedCallback() {
    subscribe(window.themeConfigs.error, (e) => {
      if (e && e.error) {
        if (e.error.name == "AbortError") return;
        this.errorList.push(e.error);
        this.renderError();
      }
    });
  }
  renderError() {
    let errors = this.errorList.map((e, i) => {
      return `<div class="error-item inline-flex w-auto items-start gap-1 bg-background text-error font-semibold rounded-sm px-3 py-2">
				${e.message || "Đã có lỗi xảy ra"}
						<button class="btn p-0 remove-error-btn" data-index="${i}">  <i class="icon icon-cross"> </i></button>

			</div>`;
    });
    this.querySelector(".error-list").innerHTML = errors.join("");
    this.querySelectorAll(".remove-error-btn").forEach((el) =>
      el.addEventListener("click", this.removeError.bind(this))
    );

    this.show();
    setTimeout(() => this.hide(), 3000);
  }
  removeError(e) {
    let index = e.currentTarget.dataset.index;
    this.errorList.splice(index, 1);
    this.renderError();
    if (this.errorList.length == 0) {
      this.hide();
    }
  }
  hide() {
    super.hide();
    this.errorList = [];
    this.querySelector(".error-list").innerHTML = "";
  }
}

defineElement("error-popup", ErrorPopup);

class EmblaComponent extends HTMLElement {
  constructor() {
    super();
  }
  addDotBtnsAndClickHandlers(emblaApi, dotsNode) {
    if (!dotsNode) return;
    let dotNodes = [];
    // Số dots = số "trang" (nhóm card vừa khung nhìn), KHÔNG phải số snap từng-card.
    // Với dragFree, 1 cú vuốt lướt qua nhiều snap từng-card nên số snap > số lần cuộn
    // người dùng cảm nhận -> gộp snap thành trang để dots khớp thao tác cuộn.
    let snapCount = 0; // số snap thực của Embla (scrollSnapList)
    let pageCount = 0; // số trang hiển thị = số dots

    // Ước lượng số card vừa 1 khung nhìn (dựa trên bước trượt của slide đầu tiên).
    const getSlidesPerView = () => {
      const slides = emblaApi.slideNodes();
      if (!slides.length) return 1;
      const viewportW = emblaApi.rootNode().clientWidth;
      const slideW = slides[0].getBoundingClientRect().width;
      if (!viewportW || !slideW) return 1;
      return Math.max(1, Math.round(viewportW / slideW));
    };

    // Ánh xạ tỉ lệ giữa dải snap [0..snapCount-1] và dải trang [0..pageCount-1].
    // Khi perView=1 thì pageCount==snapCount -> ánh xạ là đồng nhất (giữ hành vi cũ).
    const snapToPage = (snap) => {
      if (pageCount <= 1 || snapCount <= 1) return 0;
      return Math.round((snap / (snapCount - 1)) * (pageCount - 1));
    };
    const pageToSnap = (page) => {
      if (pageCount <= 1 || snapCount <= 1) return 0;
      return Math.round((page / (pageCount - 1)) * (snapCount - 1));
    };

    const addDotBtnsWithClickHandlers = () => {
      const snaps = emblaApi.scrollSnapList();
      snapCount = snaps ? snaps.length : 0;
      const perView = getSlidesPerView();
      pageCount =
        perView <= 1
          ? snapCount
          : Math.ceil(emblaApi.slideNodes().length / perView);

      // Chỉ hiện dải dots khi thực sự cuộn được (>1 trang) để không chừa khoảng trống.
      // Dùng "flex" (inline) để ghi đè class .hidden có sẵn ở một số markup (vd coupons).
      dotsNode.style.display = pageCount > 1 ? "flex" : "none";

      if (pageCount > 1) {
        dotsNode.innerHTML = Array.from({ length: pageCount })
          .map(() => '<div class="embla__dot" ></div>')
          .join("");

        dotNodes = Array.from(dotsNode.querySelectorAll(".embla__dot"));
        dotNodes.forEach((dotNode, page) => {
          dotNode.addEventListener(
            "click",
            () => emblaApi.scrollTo(pageToSnap(page)),
            false
          );
        });
      } else {
        dotsNode.innerHTML = "";
        dotNodes = [];
      }
    };

    const toggleDotBtnsActive = () => {
      const page = snapToPage(emblaApi.selectedScrollSnap());
      dotNodes.forEach((dot) => dot.classList.remove("embla__dot--selected"));
      dotNodes[page]?.classList.add("embla__dot--selected");
    };

    emblaApi
      .on("init", addDotBtnsWithClickHandlers)
      .on("reInit", addDotBtnsWithClickHandlers)
      .on("init", toggleDotBtnsActive)
      .on("reInit", toggleDotBtnsActive)
      .on("select", toggleDotBtnsActive);

    return () => {
      dotsNode.innerHTML = "";
    };
  }

  addTogglePrevNextBtnsActive(emblaApi, prevBtn, nextBtn) {
    const togglePrevNextBtnsState = () => {
      if (emblaApi.canScrollPrev()) prevBtn.removeAttribute("disabled");
      else prevBtn.setAttribute("disabled", "disabled");

      if (emblaApi.canScrollNext()) nextBtn.removeAttribute("disabled");
      else nextBtn.setAttribute("disabled", "disabled");
    };

    emblaApi
      .on("select", togglePrevNextBtnsState)
      .on("init", togglePrevNextBtnsState)
      .on("reInit", togglePrevNextBtnsState);

    return () => {
      prevBtn.removeAttribute("disabled");
      nextBtn.removeAttribute("disabled");
    };
  }

  addPrevNextBtnsClickHandlers(emblaApi, prevBtn, nextBtn) {
    if (!prevBtn || !nextBtn) return;
    const scrollPrev = () => {
      emblaApi.scrollPrev();
    };
    const scrollNext = () => {
      emblaApi.scrollNext();
    };
    prevBtn.addEventListener("click", scrollPrev, false);
    nextBtn.addEventListener("click", scrollNext, false);

    const removeTogglePrevNextBtnsActive = this.addTogglePrevNextBtnsActive(
      emblaApi,
      prevBtn,
      nextBtn
    );

    return () => {
      removeTogglePrevNextBtnsActive();
      prevBtn.removeEventListener("click", scrollPrev, false);
      nextBtn.removeEventListener("click", scrollNext, false);
    };
  }

  addWheelSupport(emblaApi, viewportNode) {
    if (!viewportNode) return;
    let locked = false;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) < 8 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const goNext = e.deltaX > 0;
      if (goNext ? !emblaApi.canScrollNext() : !emblaApi.canScrollPrev()) return;
      e.preventDefault();
      if (locked) return;
      locked = true;
      goNext ? emblaApi.scrollNext() : emblaApi.scrollPrev();
      setTimeout(() => {
        locked = false;
      }, 300);
    };
    viewportNode.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      viewportNode.removeEventListener("wheel", onWheel);
    };
  }

  addThumbBtnsClickHandlers(emblaApiMain, emblaApiThumb) {
    const slidesThumbs = emblaApiThumb.slideNodes();

    const scrollToIndex = slidesThumbs.map(
      (_, index) => () => emblaApiMain.scrollTo(index)
    );

    slidesThumbs.forEach((slideNode, index) => {
      slideNode.addEventListener("click", scrollToIndex[index], false);
    });

    return () => {
      slidesThumbs.forEach((slideNode, index) => {
        slideNode.removeEventListener("click", scrollToIndex[index], false);
      });
    };
  }
  addToggleThumbBtnsActive(emblaApiMain, emblaApiThumb) {
    const slidesThumbs = emblaApiThumb.slideNodes();

    const toggleThumbBtnsState = () => {
      emblaApiThumb.scrollTo(emblaApiMain.selectedScrollSnap());
      const previous = emblaApiMain.previousScrollSnap();
      const selected = emblaApiMain.selectedScrollSnap();
      slidesThumbs[previous].classList.remove("embla-thumbs__slide--selected");
      slidesThumbs[selected].classList.add("embla-thumbs__slide--selected");
    };

    emblaApiMain.on("select", toggleThumbBtnsState);
    emblaApiThumb.on("init", toggleThumbBtnsState);

    return () => {
      const selected = emblaApiMain.selectedScrollSnap();
      slidesThumbs[selected].classList.remove("embla-thumbs__slide--selected");
    };
  }
}

class CarouselSlider extends EmblaComponent {
  constructor() {
    super();
    this.emblaNode = this.querySelector(".embla__viewport");
    // Mặc định: cuộn theo TRANG (mỗi lần vuốt/nút đi trọn 1 nhóm card vừa khung),
    // giống carousel blog. dragFree:false để snap về trang thay vì trượt từng item.
    this.options = {
      loop: false,
      dragFree: false,
      align: "start",
      slidesToScroll: "auto",
      containScroll: "trimSnaps",
    };
    this.dotsNode = this.querySelector(".embla__dots");
    this.prevBtnNode = this.querySelector(".embla__button--prev");
    this.nextBtnNode = this.querySelector(".embla__button--next");
    let options = this.querySelector('[data-type="carousel-options"]');
    this.pluginOptions = [];
    if (options && JSON.parse(options.textContent)) {
      options = JSON.parse(options.textContent) || {};
      // MERGE (không thay thế) để carousel chỉ khai báo 1 phần (vd flashsale chỉ có
      // breakpoints) vẫn kế thừa page-scroll mặc định; key khai báo tường minh sẽ ghi đè.
      this.options = {
        ...this.options,
        ...options,
      };
    }
    if (this.dataset.disabledDrag) {
      this.options.dragFree = false;
    }
    if (this.dataset.autoplay) {
      this.options.loop = true;
      this.options.dragFree = false;
      this.pluginOptions.push(
        EmblaCarouselAutoplay({
          delay: parseInt(this.dataset.autoplay) || 5000,
        })
      );
    }
  }
  connectedCallback() {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && this.querySelector(".embla__slide")) {
        this.init();
        observer.disconnect();
      }
    });
    observer.observe(this);
  }
  init() {
    this.emblaApi = EmblaCarousel(
      this.emblaNode,
      this.options,
      this.pluginOptions
    );

    if (
      this.querySelectorAll(".embla__slide").length <= 1 &&
      (this.prevBtnNode || this.nextBtnNode)
    ) {
      this.prevBtnNode.style.display = "none";
      this.nextBtnNode.style.display = "none";
    }
    // Luôn có dots làm chỉ báo "có thể cuộn". Nếu markup chưa có .embla__dots thì
    // tự tạo và gắn vào cuối .embla; dots sẽ tự ẩn khi carousel chỉ có 1 trang.
    if (!this.dotsNode) {
      const dots = document.createElement("div");
      dots.className = "embla__dots mt-4 mx-auto";
      (this.querySelector(".embla") || this).appendChild(dots);
      this.dotsNode = dots;
    }
    this.addDotBtnsAndClickHandlers(this.emblaApi, this.dotsNode);
    this.addPrevNextBtnsClickHandlers(
      this.emblaApi,
      this.prevBtnNode,
      this.nextBtnNode
    );
    if (this.dataset.wheelScroll) {
      this.addWheelSupport(this.emblaApi, this.emblaNode);
    }
  }
}

defineElement("carousel-slider", CarouselSlider);

class ShareButton extends HTMLElement {
  constructor() {
    super();
    this.addEventListener("click", this.shareContent);
  }
  connectedCallback() {
    if (!navigator.share) {
      this.style.display = "none";
    }
  }

  async shareContent() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } catch (error) {
      }
    } else {
    }
  }
}

customElements.define("share-button", ShareButton);
if (!customElements.get('scrolling-promotion')) {
  class ScrollingPromotion extends HTMLElement {
    constructor() {
      super();
      this.promotion = this.querySelector('.scrolling-promotion__container');
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.classList.remove('scrolling-promotion--paused');
            this.init();
          } else {
            this.classList.add('scrolling-promotion--paused');
          }
        });
      });
      this.observer.observe(this);
    }
    init() {
      if (this.childElementCount == 1) {
        this.promotion.classList.add('scrolling-promotion--animated');

        for (let index = 0; index < 10; index++) {
          this.appendChild(this.promotion.cloneNode(true));
        }
      }
    }
  }
  customElements.define('scrolling-promotion', ScrollingPromotion);
}

class PageContent extends HTMLElement {
  constructor() {
    super();
    this.url = this.dataset.page;
    this.contentContainer = this.querySelector('.content')
  }
  connectedCallback() {
    if (this.dataset.defer) {
      subscribe(window.themeConfigs.firstInteraction, () => {
        this.loadContent();
      })
    } else {
      this.loadContent();

    }
  }
  loadContent() {
    let pageUrl = this.url || '';
    if (pageUrl && !/^https?:\/\//i.test(pageUrl) && pageUrl.charAt(0) !== '/') {
      pageUrl = '/pages/' + pageUrl;
    }
    fetch(pageUrl + '?view=data')
      .then(response => response.text())
      .then(html => {
        this.contentContainer.innerHTML = html || 'Nội dung đang được cập nhật...';
      })
      .catch(error => {
        this.contentContainer.innerHTML = 'Nội dung đang được cập nhật...';

        console.error('Error loading content:', error);
      })
  }
}

customElements.define('page-content', PageContent);