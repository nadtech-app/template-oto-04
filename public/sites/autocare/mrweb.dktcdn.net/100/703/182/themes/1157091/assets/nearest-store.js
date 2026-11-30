/**
 * nearest-store — modal "Tìm cửa hàng gần nhất" ở trang sản phẩm.
 *
 * Mở rộng PortalComponent (assets/main.js) nên dùng chung cơ chế portal của theme:
 * mở bằng <portal-opener> + data-portal="#nearest-store", đóng bằng overlay / phím ESC /
 * phần tử có id bắt đầu bằng "PortalClose-".
 *
 * Dữ liệu lấy từ window.EGAStoreLocator (assets/store-locator.js).
 * Chỉ gọi mạng khi người dùng thực sự mở modal, và chỉ gọi một lần mỗi pageload.
 */
(function () {
  "use strict";

  if (typeof PortalComponent === "undefined" || !window.EGAStoreLocator) return;

  var SL = window.EGAStoreLocator;

  /** Bỏ dấu tiếng Việt để "go vap" khớp được "Gò Vấp". */
  function normalize(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  class NearestStore extends PortalComponent {
    constructor() {
      super();
      this.listEl = this.querySelector("[data-store-list]");
      this.statusEl = this.querySelector("[data-store-status]");
      this.searchEl = this.querySelector("[data-store-search]");
      this.loaded = false;
      this.stores = [];

      if (this.searchEl) {
        this.searchEl.addEventListener("input", this.onSearch.bind(this));
      }
    }

    onSearch() {
      var query = normalize(this.searchEl.value.trim());
      if (!query) {
        this.render(this.stores);
        return;
      }
      var matched = this.stores.filter(function (store) {
        return (
          normalize(store.name).indexOf(query) !== -1 ||
          normalize(store.address).indexOf(query) !== -1 ||
          normalize(store.district).indexOf(query) !== -1
        );
      });
      this.render(matched, query);
    }

    show(opener) {
      super.show(opener);
      if (this.loaded) return;
      this.loaded = true;
      this.load();
    }

    setStatus(message, tone) {
      if (!this.statusEl) return;
      this.statusEl.textContent = message || "";
      this.statusEl.hidden = !message;
      // Dùng data-tone cho CSS thay vì đổi class màu trực tiếp, để thông báo thành công
      // không phải mượn phần tử báo lỗi như bản gốc của Wolf Yoga.
      this.statusEl.dataset.tone = tone || "info";
    }

    load() {
      var self = this;
      var sheet = this.dataset.spreadsheet;

      this.setStatus("Đang tải danh sách cửa hàng…", "info");

      SL.fetchStores(sheet)
        .then(function (stores) {
          if (!stores.length) {
            self.setStatus("Chưa có cửa hàng nào được thiết lập.", "warn");
            return;
          }
          // Có danh sách rồi thì hiển thị ngay, việc định vị chỉ để sắp xếp lại.
          self.stores = stores;
          self.render(stores);
          self.setStatus("Đang xác định vị trí của bạn…", "info");

          return SL.getPosition()
            .then(function (origin) {
              var sorted = SL.sortByDistance(stores, origin);
              // Cập nhật cả danh sách gốc để ô tìm kiếm cũng lọc trên thứ tự đã sắp xếp.
              self.stores = sorted;
              self.onSearch ? self.onSearch() : self.render(sorted);
              var nearest = sorted[0];
              self.setStatus(
                nearest && nearest.distance != null
                  ? "Cửa hàng gần bạn nhất: " + nearest.name + " (" + nearest.distance.toFixed(1) + " km)"
                  : "Không có cửa hàng nào đủ dữ liệu toạ độ để tính khoảng cách.",
                "success"
              );
            })
            .catch(function (err) {
              var messages = {
                denied: "Bạn đã từ chối quyền truy cập vị trí. Dưới đây là toàn bộ cửa hàng.",
                unsupported: "Trình duyệt không hỗ trợ định vị. Dưới đây là toàn bộ cửa hàng.",
                unavailable: "Không lấy được vị trí của bạn. Dưới đây là toàn bộ cửa hàng.",
              };
              self.setStatus(messages[err && err.code] || messages.unavailable, "warn");
            });
        })
        .catch(function (err) {
          self.setStatus(err.message || "Không tải được danh sách cửa hàng.", "error");
        });
    }

    /**
     * Hiển thị TOÀN BỘ cửa hàng được truyền vào — danh sách tự cuộn trong modal.
     * Không cắt bớt: bản đầu giới hạn 5 rồi ghi "và N cửa hàng khác" là ngõ cụt,
     * người dùng không có cách nào xem tiếp. Muốn thu hẹp thì dùng ô tìm kiếm.
     */
    render(stores, query) {
      if (!this.listEl) return;

      var esc = SL.escapeHtml;

      if (!stores.length) {
        this.listEl.innerHTML =
          '<li class="nearest-store__empty">Không tìm thấy cửa hàng nào khớp với "' +
          esc(query || "") +
          '".</li>';
        return;
      }

      this.listEl.innerHTML = stores
        .map(function (store) {
          var distance =
            store.distance != null
              ? '<span class="nearest-store__distance">' +
                store.distance.toFixed(1) +
                " km</span>"
              : "";

          var phone = store.phone
            ? '<a class="nearest-store__phone" href="tel:' +
              esc(store.phone.replace(/\s+/g, "")) +
              '"><i class="icon icon-calling-phone" aria-hidden="true"></i>' +
              esc(store.phone) +
              "</a>"
            : "";

          return (
            '<li class="nearest-store__item">' +
            '<div class="nearest-store__head">' +
            '<span class="nearest-store__name">' + esc(store.name) + "</span>" +
            distance +
            "</div>" +
            '<p class="nearest-store__address">' +
            '<i class="icon icon-location" aria-hidden="true"></i>' +
            '<span>' + esc(store.address) + "</span>" +
            "</p>" +
            '<div class="nearest-store__actions">' +
            phone +
            '<a class="nearest-store__directions" target="_blank" rel="noopener" href="' +
            esc(SL.directionsUrl(store)) +
            '"><i class="icon icon-external" aria-hidden="true"></i>Chỉ đường</a>' +
            "</div>" +
            "</li>"
          );
        })
        .join("");

      // Cuộn lên đầu sau mỗi lần render: nếu người dùng đang cuộn giữa danh sách rồi gõ
      // tìm kiếm, giữ nguyên vị trí cũ sẽ khiến kết quả trông như trống.
      this.listEl.scrollTop = 0;
    }
  }

  defineElement("nearest-store", NearestStore);
})();
