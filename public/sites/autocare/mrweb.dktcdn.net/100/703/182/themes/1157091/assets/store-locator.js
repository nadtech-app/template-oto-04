/**
 * store-locator — module dữ liệu cửa hàng dùng chung.
 *
 * Dùng bởi: assets/nearest-store.js (modal trang sản phẩm) và templates/page.shoplist.bwt.
 * Nguồn dữ liệu: Google Sheet công khai qua gviz/tq API (settings.store_locator_spreadsheet).
 *
 * Cấu trúc cột trong Sheet (đọc theo VỊ TRÍ, không theo tên — Sheet không có hàng tiêu đề):
 *   0 = Tỉnh/thành   1 = Tên cửa hàng   2 = Địa chỉ   3 = SĐT   4 = Mã nhúng bản đồ
 *   5 = Lat (tuỳ chọn)   6 = Lng (tuỳ chọn)   7 = Loại cửa hàng
 *
 * Toạ độ: ưu tiên cột 5/6 nếu có. Nếu trống thì trích từ URL nhúng Google Maps ở cột 4
 * (chuỗi pb=... chứa sẵn !2d<lng>!3d<lat>). Nhờ vậy các cửa hàng cũ không cần nhập lại toạ độ.
 * Cột 5/6 vẫn hữu ích để ghi đè khi mã nhúng bị sai (ví dụ copy nhầm chi nhánh khác).
 */
(function () {
  "use strict";

  var cache = null;

  /** Trích lng/lat từ URL nhúng Google Maps. Trả null nếu không khớp. */
  function coordsFromMapEmbed(html) {
    if (!html) return null;
    var m = /!2d(-?\d+(?:\.\d+)?)!3d(-?\d+(?:\.\d+)?)/.exec(html);
    if (!m) return null;
    return { lng: parseFloat(m[1]), lat: parseFloat(m[2]) };
  }

  function cellValue(row, index) {
    var cell = row.c && row.c[index];
    return cell && cell.v != null ? String(cell.v).trim() : "";
  }

  /** Chặn XSS: dữ liệu Sheet do người khác sửa được, không đổ thẳng vào innerHTML. */
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /** Khoảng cách Haversine (km). Không cần Google Maps API key. */
  function distanceKm(lat1, lng1, lat2, lng2) {
    var R = 6371;
    var dLat = ((lat2 - lat1) * Math.PI) / 180;
    var dLng = ((lng2 - lng1) * Math.PI) / 180;
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  /** URL chỉ đường Google Maps — ưu tiên toạ độ, không có thì dùng địa chỉ dạng chữ. */
  function directionsUrl(store) {
    var dest =
      store.lat != null && store.lng != null
        ? store.lat + "," + store.lng
        : store.address || store.name;
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(dest);
  }

  function parseSheetId(url) {
    var m = /\/d\/([a-zA-Z0-9-_]+)/.exec(url || "");
    return m ? m[1] : null;
  }

  /**
   * Tải danh sách cửa hàng. Cache theo pageload — mở modal nhiều lần chỉ gọi mạng 1 lần.
   * gviz/tq trả về JS bọc quanh JSON nên phải cắt từ '{' đầu tới '}' cuối.
   */
  function fetchStores(spreadsheetUrl) {
    if (cache) return cache;

    var id = parseSheetId(spreadsheetUrl);
    if (!id) {
      cache = Promise.reject(new Error("Chưa cấu hình Google Sheet cửa hàng."));
      return cache;
    }

    var url =
      "https://docs.google.com/spreadsheets/d/" + id + "/gviz/tq?tqx=out:json&tq&gid=0";

    cache = fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("Không tải được dữ liệu cửa hàng (mã " + r.status + ").");
        return r.text();
      })
      .then(function (text) {
        var start = text.indexOf("{");
        var end = text.lastIndexOf("}");
        if (start < 0 || end < 0) throw new Error("Dữ liệu cửa hàng không hợp lệ.");
        var payload = JSON.parse(text.slice(start, end + 1));
        var rows = (payload.table && payload.table.rows) || [];

        return rows
          .map(function (row) {
            // Toạ độ lấy trực tiếp từ mã nhúng Google Maps (cột E) — merchant chỉ
            // cần dán iframe, không phải nhập vĩ độ/kinh độ.
            var mapEmbed = cellValue(row, 4);
            var lat = null;
            var lng = null;
            var fromMap = coordsFromMapEmbed(mapEmbed);
            if (fromMap) {
              lat = fromMap.lat;
              lng = fromMap.lng;
            }

            return {
              district: cellValue(row, 0),
              name: cellValue(row, 1),
              address: cellValue(row, 2),
              phone: cellValue(row, 3),
              mapEmbed: mapEmbed,
              lat: lat,
              lng: lng,
              type: cellValue(row, 5),
            };
          })
          .filter(function (store) {
            return store.name;
          });
      })
      .catch(function (err) {
        cache = null; // cho phép thử lại ở lần mở sau
        throw err;
      });

    return cache;
  }

  /** Vị trí người dùng. Reject kèm mã lỗi để bên gọi phân biệt từ chối quyền vs lỗi khác. */
  function getPosition(timeoutMs) {
    return new Promise(function (resolve, reject) {
      if (!navigator.geolocation) {
        reject({ code: "unsupported" });
        return;
      }
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        function (err) {
          reject({
            code: err.code === err.PERMISSION_DENIED ? "denied" : "unavailable",
          });
        },
        { timeout: timeoutMs || 10000, maximumAge: 300000 }
      );
    });
  }

  /** Gắn khoảng cách rồi sắp xếp gần → xa. Cửa hàng thiếu toạ độ dồn xuống cuối. */
  function sortByDistance(stores, origin) {
    return stores
      .map(function (store) {
        var d =
          store.lat != null && store.lng != null
            ? distanceKm(origin.lat, origin.lng, store.lat, store.lng)
            : null;
        return Object.assign({}, store, { distance: d });
      })
      .sort(function (a, b) {
        if (a.distance == null) return 1;
        if (b.distance == null) return -1;
        return a.distance - b.distance;
      });
  }

  window.EGAStoreLocator = {
    fetchStores: fetchStores,
    getPosition: getPosition,
    sortByDistance: sortByDistance,
    distanceKm: distanceKm,
    directionsUrl: directionsUrl,
    escapeHtml: escapeHtml,
    coordsFromMapEmbed: coordsFromMapEmbed,
  };
})();