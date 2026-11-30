/**
 * vat-lookup.js — Tự động tra cứu tên & địa chỉ công ty từ Mã số thuế.
 *
 * Nguồn dữ liệu: VietQR public business API (tổng hợp từ Cục Thuế, CORS *, không cần key).
 * Hành vi: người dùng gõ MST hợp lệ rồi bấm nút "Tra cứu" -> gọi API -> điền
 * "Tên công ty" và "Địa chỉ công ty" trong cùng khối .bill-field.
 * Cố ý KHÔNG tra tự động khi gõ, để tránh gọi API liên tục lúc khách sửa MST.
 *
 * Fail mềm: mọi lỗi mạng/không tìm thấy chỉ hiện gợi ý nhập tay, không chặn thao tác.
 */
(function () {
  const { defineElement } = window.EGATheme;

  const API_ENDPOINT = "https://api.vietqr.io/v2/business/";
  const CACHE_PREFIX = "ega:vat:";
  const REQUEST_TIMEOUT_MS = 8000;
  // MST Việt Nam: 10 số, hoặc 10 số + "-" + 3 số (mã đơn vị trực thuộc)
  const TAX_CODE_PATTERN = /^\d{10}(-\d{3})?$/;
  const ACTIVE_STATUS = "NNT đang hoạt động";

  class VatLookup extends HTMLElement {
    constructor() {
      super();
      this.input = this.querySelector("[data-vat-code]");
      this.button = this.querySelector("[data-vat-search]");
      this.status = this.querySelector(".vat-lookup-status");
      this.controller = null;
      // MST đã tra thành công gần nhất — tránh gọi lại API khi bấm liên tục
      this.lastLookedUp = "";
    }

    connectedCallback() {
      if (!this.hasAttribute("data-active") || !this.input || !this.button) return;
      this.fields = {
        name: this.closest(".bill-field")?.querySelector("[data-vat-name]"),
        address: this.closest(".bill-field")?.querySelector("[data-vat-address]"),
      };
      if (!this.fields.name && !this.fields.address) return;

      this.input.addEventListener("input", this.onInput.bind(this));
      // Enter trong ô MST = bấm nút tra cứu, không submit cả form
      this.input.addEventListener("keydown", this.onKeydown.bind(this));
      this.button.addEventListener("click", this.onSearchClick.bind(this));
      this.syncButtonState();
    }

    disconnectedCallback() {
      this.controller?.abort();
    }

    /** Chuẩn hoá: bỏ khoảng trắng, chỉ giữ số và dấu gạch nối */
    normalize(value) {
      return (value || "").replace(/[^\d-]/g, "");
    }

    /**
     * Bỏ qua tra cứu nếu MST này vừa tra xong VÀ các ô đích vẫn còn dữ liệu.
     * Kiểm tra thêm ô đích vì VatDrawer.reset() có thể xoá form mà không bắn event.
     */
    isAlreadyApplied(code) {
      if (code !== this.lastLookedUp) return false;
      return Boolean(this.fields.name?.value || this.fields.address?.value);
    }

    /** Bật/tắt nút theo tính hợp lệ của MST — chặn gọi API vô ích */
    syncButtonState() {
      const code = this.normalize(this.input.value);
      this.button.disabled =
        !TAX_CODE_PATTERN.test(code) || this.classList.contains("is-loading");
    }

    onInput() {
      const code = this.normalize(this.input.value);
      if (this.input.value !== code) this.input.value = code;
      // Sửa MST thì thông tin cũ không còn đúng nữa — xoá trạng thái, chờ tra lại
      if (code !== this.lastLookedUp) this.setStatus("");
      this.syncButtonState();
    }

    onKeydown(event) {
      if (event.key !== "Enter") return;
      event.preventDefault();
      if (!this.button.disabled) this.onSearchClick();
    }

    onSearchClick() {
      const code = this.normalize(this.input.value);
      if (!TAX_CODE_PATTERN.test(code)) return;
      if (this.isAlreadyApplied(code)) {
        this.setStatus("Thông tin công ty đã được điền.", "success");
        return;
      }
      this.lookup(code);
    }

    setStatus(message, state) {
      if (!this.status) return;
      this.status.textContent = message;
      this.status.dataset.state = state || "";
      this.classList.toggle("is-loading", state === "loading");
      this.syncButtonState();
    }

    readCache(code) {
      try {
        const cached = sessionStorage.getItem(CACHE_PREFIX + code);
        return cached ? JSON.parse(cached) : null;
      } catch (e) {
        return null;
      }
    }

    writeCache(code, data) {
      try {
        sessionStorage.setItem(CACHE_PREFIX + code, JSON.stringify(data));
      } catch (e) {
        /* sessionStorage đầy hoặc bị chặn — bỏ qua, cache chỉ là tối ưu */
      }
    }

    async lookup(code) {
      const cached = this.readCache(code);
      if (cached) {
        this.lastLookedUp = code;
        this.applyResult(cached);
        return;
      }

      this.controller?.abort();
      this.controller = new AbortController();
      const timeoutId = setTimeout(() => this.controller.abort(), REQUEST_TIMEOUT_MS);
      this.setStatus("Đang tra cứu thông tin công ty…", "loading");

      try {
        const response = await fetch(API_ENDPOINT + encodeURIComponent(code), {
          signal: this.controller.signal,
        });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const result = await response.json();

        if (result.code !== "00" || !result.data) {
          this.setStatus(
            "Không tìm thấy mã số thuế này, vui lòng nhập thông tin thủ công.",
            "empty"
          );
          return;
        }
        this.lastLookedUp = code;
        this.writeCache(code, result.data);
        this.applyResult(result.data);
      } catch (error) {
        // AbortError do người dùng gõ tiếp — không phải lỗi thật, giữ nguyên trạng thái
        if (error.name === "AbortError") return;
        this.setStatus(
          "Không tra cứu được lúc này, vui lòng nhập thông tin thủ công.",
          "error"
        );
      } finally {
        clearTimeout(timeoutId);
        this.classList.remove("is-loading");
        this.syncButtonState();
      }
    }

    /** Điền dữ liệu vào form + báo trạng thái hoạt động của doanh nghiệp */
    applyResult(data) {
      this.fillField(this.fields.name, data.name);
      this.fillField(this.fields.address, data.address);

      const isActive = !data.status || data.status === ACTIVE_STATUS;
      this.setStatus(
        isActive ? "Đã điền thông tin công ty." : `Lưu ý: ${data.status}`,
        isActive ? "success" : "warning"
      );
    }

    fillField(field, value) {
      if (!field || !value) return;
      field.value = value;
      // Kích hoạt validate sẵn có của VatDrawer để xoá thông báo lỗi cũ
      field.dispatchEvent(new Event("change", { bubbles: true }));
      field.classList.add("vat-lookup-filled");
      setTimeout(() => field.classList.remove("vat-lookup-filled"), 1200);
    }
  }

  defineElement("vat-lookup", VatLookup);
})();
