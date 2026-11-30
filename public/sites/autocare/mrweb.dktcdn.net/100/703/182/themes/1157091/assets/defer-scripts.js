function getScript(scriptUrl, callback) {
  var script = document.createElement("script");
  var prior = document.getElementsByTagName("script")[0];
  script.async = 1;

  script.onload = script.onreadystatechange = function (_, isAbort) {
    if (
      isAbort ||
      !script.readyState ||
      /loaded|complete/.test(script.readyState)
    ) {
      script.onload = script.onreadystatechange = null;
      script = undefined;

      if (!isAbort && callback) setTimeout(callback, 0);
    }
  };

  script.src = scriptUrl;
  prior.parentNode.insertBefore(script, prior);
}
function loadCSS(url) {
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = url;
  document.head.appendChild(link);
}

let loaded;
function loadDefer() {
  if (loaded) return;
  loaded = true;
  loadCSS(window.themeConfigs.vendorsCssLink);
  getScript(window.themeConfigs.vendorsJSLink, (e) => {
    //
    publish(window.themeConfigs.firstInteraction, e);
  });
}

document.addEventListener("DOMContentLoaded", (event) => {
  let events = ["mousemove", "touchstart", "scroll"];
  events.forEach((event) => {
    window.addEventListener(
      event,
      () => {
        loadDefer();
      },
      { once: true }
    );
  });
  if (window.pageYOffset >= window.innerHeight) {
    loadDefer();
  }

  // Trong trình tuỳ biến giao diện, trang xem thử nằm trong iframe còn
  // merchant thao tác ở khung cài đặt bên ngoài, nên iframe KHÔNG nhận được
  // mousemove/touchstart/scroll -> `firstInteraction` không bao giờ phát. Mà nhiều
  // thành phần cốt lõi của trang sản phẩm được đăng ký bên trong khối chờ sự kiện đó
  // (variant-picker, media-gallery, quantity-input, card-product, quick-view...).
  // Hậu quả: đổi biến thể trong trình tuỳ biến không cập nhật giá, tồn kho hay nút
  // mua — nhìn như theme hỏng, dù ngoài site vẫn chạy đúng.
  // Chỉ nạp ngay trong ngữ cảnh này, giữ nguyên nạp trễ cho khách thật để không
  // ảnh hưởng điểm tốc độ.
  var inThemeEditor =
    window.self !== window.top ||
    /[?&]designThemeId=/.test(window.location.search);
  if (inThemeEditor) {
    loadDefer();
  }
});

function mailChimpResponse(form, resp) {
  let alert = form.next();
  if (resp.result === "success") {
    if (resp.msg == "Thank you for subscribing!") {
      alert
        .find(".mailchimp-success")
        .html("Cảm ơn bạn đã đăng ký!")
        .fadeIn(900);
    } else if (resp.msg && resp.msg.indexOf("already subscribed") !== -1) {
      alert
        .find(".mailchimp-success")
        .html("Bạn đã đăng ký trước đó, thông tin của bạn đã được cập nhật. Cảm ơn bạn!")
        .fadeIn(900);
    } else {
      alert
        .find(".mailchimp-success")
        .html("" + resp.msg)
        .fadeIn(900);
    }
    $(".mailchimp-error").fadeOut(100);
  } else if (resp.result === "error") {
    if (resp.msg == "0 - Please enter a value") {
      alert
        .find(".mailchimp-error")
        .html("Vui lòng nhập các trường thông tin")
        .fadeIn(900);
    } else if (resp.msg == "0 - An email address must contain a single @") {
      alert
        .find(".mailchimp-error")
        .html("Địa chỉ email phải chứa ký tự @")
        .fadeIn(900);
    } else if (
      resp.msg ==
      "This email cannot be added to this list. Please enter a different email address."
    ) {
      alert
        .find(".mailchimp-error")
        .html(
          "Email này không thể được thêm vào danh sách này. Vui lòng nhập một địa chỉ email khác."
        )
        .fadeIn(900);
    } else if (
      resp.msg.includes(
        "0 - The domain portion of the email address is invalid"
      )
    ) {
      alert
        .find(".mailchimp-error")
        .html("Phần tên miền của địa chỉ email không hợp lệ")
        .fadeIn(900);
    } else if (
      resp.msg.includes(
        "0 - The username portion of the email address is empty"
      )
    ) {
      alert
        .find(".mailchimp-error")
        .html("Phần tên người dùng của địa chỉ email trống")
        .fadeIn(900);
    } else if (
      resp.msg.includes(
        "0 - The username portion of the email address is invalid"
      )
    ) {
      alert
        .find(".mailchimp-error")
        .html("Phần tên người dùng của địa chỉ email không hợp lệ")
        .fadeIn(900);
    } else if (resp.msg == "Thank you for subscribing!") {
      alert.find(".mailchimp-error").html("Cảm ơn bạn đã đăng ký!").fadeIn(900);
    } else {
      alert
        .find(".mailchimp-error")
        .html("" + resp.msg)
        .fadeIn(900);
    }
  }
}
function horizontalNav() {
  return {
    wrapper: $('.navigation--horizontal .navigation-horizontal-wrapper'),
    navigation: $('.navigation--horizontal nav'),
    item: $('.navigation--horizontal .navigation-horizontal .menu-item'),
    arrows: $('.navigation-arrows'),

    // Tính tổng chiều rộng thực của navigation
    calculateTotalWidth: function () {
      let totalWidth = 0;
      this.item.each(function () {
        totalWidth += $(this).outerWidth(true);
      });
      return totalWidth;
    },

    handleArrowClick: function (e) {
      const direction = $(e.currentTarget).hasClass('prev') ? 'prev' : 'next';
      this.handleScroll(direction);
    },

    // Cuộn bằng margin-left. TUYỆT ĐỐI KHÔNG dùng transform: transform (kể cả
    // translateX(0)) biến <nav> thành khối chứa của phần tử position: absolute, nên
    // mega menu — vốn bung full-width theo <header class="header relative"> — bị gò
    // vào bề rộng nav rồi dính luôn overflow: clip của wrapper (đo được: panel tụt
    // từ 1440px xuống 682px và bị cắt mất cột sản phẩm).
    // Margin âm từng làm khung tự co theo nội dung, nhưng wrapper giờ là
    // `flex: 1 1 auto` (chiếm trọn rãnh) nên không còn co nữa.
    currentOffset: function () {
      return parseFloat(this.navigation[0].style.marginLeft) || 0;
    },

    setOffset: function (px) {
      this.navigation.css('margin-left', px + 'px');
    },

    // Ẩn item chỉ hiện được một phần, để mép khung không bao giờ cắt ngang chữ.
    // Dùng visibility (không phải display) để item vẫn giữ chỗ — bỏ hẳn chỗ thì các
    // item sau dồn lên, làm sai cả phép đo cuộn lẫn bề rộng khung.
    tidy: function () {
      const wrapper = this.wrapper[0];
      if (!wrapper) return;
      this.item.css('visibility', ''); // đo lại từ trạng thái sạch
      const wr = wrapper.getBoundingClientRect();
      this.item.each(function () {
        const b = this.getBoundingClientRect();
        const chamKhung = b.right > wr.left + 0.5 && b.left < wr.right - 0.5;
        const hienTron = b.left >= wr.left - 0.5 && b.right <= wr.right + 0.5;
        if (chamKhung && !hienTron) this.style.visibility = 'hidden';
      });
    },

    handleScroll: function (direction) {
      const wrapper = this.wrapper[0];
      if (!wrapper || !this.item.length) return;

      // Mọi phép đo dùng getBoundingClientRect. Bản cũ trộn wrapper.width()
      // (content-box) với tổng outerWidth của item — hai phép đo lệch ~18px nên
      // giới hạn cuộn dừng sớm, item CUỐI không bao giờ ra hết khỏi mép phải.
      const wr = wrapper.getBoundingClientRect();
      const rects = this.item.toArray().map((el) => el.getBoundingClientRect());
      const currentMargin = this.currentOffset();

      // Cuộn theo ĐÚNG ranh giới item. Bản cũ nhảy 80% bề rộng khung — một lượng
      // tuỳ ý, nên mép khung luôn rơi vào giữa một item và cắt ngang chữ.
      let targetMargin = currentMargin;

      if (direction === 'next') {
        // Item đầu tiên còn thò khỏi mép phải -> kéo về sát mép trái.
        const i = rects.findIndex((r) => r.right > wr.right + 0.5);
        if (i >= 0) targetMargin = currentMargin - (rects[i].left - wr.left);
      } else {
        // Lùi trọn một cửa sổ.
        let j = 0;
        for (let i = rects.length - 1; i >= 0; i--) {
          if (rects[i].left + wr.width <= wr.left + 0.5) {
            j = i;
            break;
          }
        }
        targetMargin = currentMargin - (rects[j].left - wr.left);
      }

      // Mốc cuộn xa nhất: item TRÁI NHẤT mà từ đó tới hết dải vẫn vừa khung.
      // Không ép mép phải item cuối trùng mép phải khung — làm vậy thì phần dư dồn
      // hết sang trái, nhìn như menu bị canh phải. Dừng ở ranh giới item thì mép
      // trái luôn khít, phần dư nằm bên phải (cạnh cụm mũi tên).
      const lastRight = rects[rects.length - 1].right;
      let endIdx = rects.length - 1;
      for (let i = 0; i < rects.length; i++) {
        if (lastRight - rects[i].left <= wr.width + 0.5) {
          endIdx = i;
          break;
        }
      }
      const minMargin = Math.min(currentMargin - (rects[endIdx].left - wr.left), 0);
      targetMargin = Math.max(minMargin, Math.min(0, targetMargin));

      // Hiện lại tất cả trong lúc trượt (nếu không, item vừa lộ ra chỉ xuất hiện
      // đột ngột ở cuối), rồi ẩn phần nửa vời khi đã dừng.
      this.item.css('visibility', '');
      this.setOffset(targetMargin);
      clearTimeout(this._tidyTimer);
      this._tidyTimer = setTimeout(() => this.tidy(), 330); // khớp transition 0.3s

      // Cập nhật trạng thái nút
      const isAtStart = targetMargin >= 0;
      const isAtEnd = targetMargin <= minMargin;

      this.arrows.find('.prev').prop('disabled', isAtStart);
      this.arrows.find('.next').prop('disabled', isAtEnd);
    },

    // Đo lại và bật/tắt mũi tên cuộn. Tách riêng khỏi init() để gọi lại khi resize.
    refresh: function () {
      // Về trạng thái sạch trước khi đo: bỏ ghim bề rộng và đưa dải về đầu, nếu
      // không thì đo trúng kích thước đã bị margin âm của lần trước bóp méo.
      // Phải TẮT transition khi reset — để nguyên thì margin còn đang trượt về 0
      // lúc đo, và ta ghim nhầm bề rộng đang bị bóp (đo được 417px thay vì 682px
      // khi đổi khổ màn hình ngay sau lúc vừa cuộn).
      this.navigation.css('transition', 'none');
      this.setOffset(0);
      this.wrapper.css('width', '');
      void this.wrapper[0].offsetWidth; // ép reflow để phép đo dưới đây là của trạng thái mới

      const totalWidth = Math.floor(this.calculateTotalWidth());
      // Đo khung SAU khi đã bỏ class overflow-menu, rồi mới quyết định gắn lại,
      // nếu không phép đo bị lệch đúng bằng phần max-width bị trừ đi (70px).
      this.wrapper.removeClass('overflow-menu');
      const containerWidth = Math.floor(this.wrapper.width());
      const isOverflow = totalWidth > containerWidth;

      // Hiện/ẩn mũi tên bằng class `overflow-menu` (xem header.css) thay vì .show()/.hide()
      // — jQuery .show() gắn inline display:block làm hỏng layout flex của cụm mũi tên.
      if (isOverflow) {
        this.wrapper.addClass('overflow-menu');
        // GHIM bề rộng bằng pixel. Margin-left âm làm flex item co theo nội dung
        // (đo được 682 -> 620px) kể cả khi đã đặt `flex: 1 1 auto`, vì flex-basis
        // `auto` vẫn lấy kích thước nội dung. Khung co thì giới hạn cuộn tính hụt
        // và item cuối ("Liên hệ") không bao giờ ra hết mép phải.
        this.wrapper.css('width', this.wrapper[0].getBoundingClientRect().width + 'px');
      }

      this.navigation.css('transition', ''); // trả lại hiệu ứng trượt cho lần bấm sau

      this.arrows.find('.prev').prop('disabled', true);
      this.arrows.find('.next').prop('disabled', !isOverflow);

      // Hoãn sang khung hình sau: bề rộng khung chỉ chốt khi class overflow-menu
      // (đổi cả flex lẫn overflow) và layout mới đã áp xong. Gọi ngay tại đây thì
      // tidy() đo trên layout cũ và ẩn nhầm item.
      requestAnimationFrame(() => this.tidy());
    },

    init: function () {
      this.refresh();
      this.arrows.find('button').click((e) => this.handleArrowClick(e));
    }
  };
}
let lastScrollTop = 0;
function initStickyHeader() {
  const stickyHeader = $('.header')
  const isInputFocus = $('.header input:focus').length > 0
  let height = isInputFocus ? 400 : 250;

  let sticky = window.innerHeight / 2 > height ? height : window.innerHeight / 2;
  // Thêm tuỳ chọn: chỉ thêm class active khi scroll lên
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  let isScrollUp = scrollTop < lastScrollTop;
  if (!window.themeConfigs || !window.themeConfigs.stickyHeader) return
  if (scrollTop != lastScrollTop + 20) {
    if (window.pageYOffset > sticky) {
      // Nếu có option scrollUpOnly thì chỉ thêm class khi scroll lên
      if (window.themeConfigs && window.themeConfigs.stickyHeader == 'scroll-up-only') {
        if (isScrollUp && window.pageYOffset > sticky) {
          stickyHeader.addClass("active");
          $('body').addClass("header-pinned")
        } else {
          stickyHeader.removeClass("active");
          $('body').removeClass("header-pinned")
        }
      } else {
        // Mặc định như cũ: luôn thêm class khi vượt sticky
        setTimeout(() => {
          stickyHeader.addClass("active");
          $('body').addClass("header-pinned")
        }, 100);
      }
    } else {
      stickyHeader.removeClass("active");
      $('body').removeClass("header-pinned")
    }
  }
  lastScrollTop = scrollTop;

}
function lazyloadSrc() {
  const elements = document.querySelectorAll("[data-lazyload]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target;
          element.src = element.dataset.src;
          observer.unobserve(element);
        }
      });
    },
    { root: null, threshold: 0.5 }
  );

  elements.forEach((element) => observer.observe(element));
}
initStickyHeader();
// Menu ngang: phải đo lại khi đổi kích thước cửa sổ. Trước đây chỉ đo 1 lần lúc tải,
// nên khi tải ở khổ mobile rồi kéo rộng ra (~1024px) menu dài tràn ra và đè lên nút
// LIVE / chọn ngôn ngữ vì mũi tên cuộn không bao giờ được kích hoạt.
(function initHorizontalNavResponsive() {
  const desktop = window.matchMedia("(min-width: 992px)");
  let nav = null;
  let resizeTimer = null;

  const sync = () => {
    if (!desktop.matches) return;
    if (!nav) {
      nav = horizontalNav();
      nav.init();
    } else {
      nav.refresh();
    }
  };

  sync();
  desktop.addEventListener("change", sync);
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(sync, 150);
  });

  // Cho phép đóng mega-menu bằng phím Esc hoặc click ra ngoài (menu mở bằng :hover,
  // trên màn hình thấp panel phủ gần kín viewport nên không rê chuột ra được).
  const dismiss = () => {
    document
      .querySelectorAll(".navigation-horizontal .menu-item")
      .forEach((item) => item.classList.add("submenu-dismissed"));
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") dismiss();
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navigation--horizontal")) dismiss();
  });

  document
    .querySelectorAll(".navigation-horizontal .menu-item")
    .forEach((item) =>
      item.addEventListener("mouseleave", () =>
        item.classList.remove("submenu-dismissed")
      )
    );
})();

// Định vị panel menu xổ xuống (.submenu.default) của menu ngang desktop.
// .submenu là position: absolute và khối chứa là <header class="header relative">
// — KHÔNG được đặt position: relative cho .menu-item vì khối chứa khi đó rơi vào
// .navigation-horizontal-wrapper (overflow: hidden) và panel bị cắt mất hoàn toàn.
// Do đó phải tự tính offset trái của mục menu so với header rồi ghi vào biến CSS
// --submenu-left. Menu ngang cuộn bằng margin-left âm (handleScroll) nên phải tính
// lại MỖI LẦN rê chuột, không tính một lần lúc tải.
(function initHorizontalSubmenuPosition() {
  const EDGE_GAP = 8; // chừa lề để panel không dính sát mép
  const FLYOUT_WIDTH = 240; // = 24rem (root font-size của theme là 10px)

  // Tính vị trí ngang của panel cấp 2 so với <header>
  const positionPanel = (item, panel) => {
    const header = item.closest(".header");
    if (!header) return;
    const h = header.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    const w = panel.offsetWidth || FLYOUT_WIDTH;
    let left = r.left - h.left;
    // Kẹp lại để panel không tràn qua mép phải của header
    left = Math.max(0, Math.min(left, h.width - w - EDGE_GAP));
    panel.style.setProperty("--submenu-left", left + "px");
  };

  // Panel cấp 3 mặc định bay sang phải; lật sang trái nếu vượt mép phải viewport
  const positionFlyout = (col) => {
    const flyout = col.querySelector(":scope > ul");
    if (!flyout) return;
    const r = col.getBoundingClientRect();
    const w = flyout.offsetWidth || FLYOUT_WIDTH;
    col.classList.toggle(
      "submenu__col--flip",
      r.right + w > window.innerWidth - EDGE_GAP
    );
  };

  document
    .querySelectorAll(".navigation-horizontal .menu-item")
    .forEach((item) => {
      const panel = item.querySelector(":scope > .submenu.default");
      if (!panel) return;
      item.addEventListener("mouseenter", () => positionPanel(item, panel));
      panel
        .querySelectorAll(".submenu__col")
        .forEach((col) =>
          col.addEventListener("mouseenter", () => positionFlyout(col))
        );
    });
})();
subscribe(window.themeConfigs.firstInteraction, (e) => {
  $("#mc-form").ajaxChimp({
    language: "en",
    callback: (resp) => mailChimpResponse($("#mc-form"), resp),
    url: window.themeConfigs.newsletterFormAction,
  });
  function awe_backtotop() {
    if ($(".back-to-top").length) {
      var scrollTrigger = 100, // px
        backToTop = function () {
          var scrollTop = $(window).scrollTop();
          if (scrollTop > scrollTrigger) {
            $(".back-to-top").addClass("show");
          } else {
            $(".back-to-top").removeClass("show");
          }

          if (scrollTop > $(document).height() - 700) {
            $(".back-to-top").addClass("end");
          } else {
            $(".back-to-top").removeClass("end");
          }
        };
      backToTop();
      $(window).on("scroll", function () {
        backToTop();
      });
      $(".back-to-top").on("click", function (e) {
        e.preventDefault();
        $("html,body").animate(
          {
            scrollTop: 0,
          },
          700
        );
      });
    }
  }
  window.awe_backtotop = awe_backtotop;
  awe_backtotop();

  function initNavigation() {
    $(window).scroll(initStickyHeader);
    $(".floating_banner .btn").click((e) => {
      $(".floating_banner").remove();
    });
  }

  initNavigation();
  document.querySelectorAll("[data-lazyload]").forEach((el) => {
    if (el.dataset.src) {
      el.src = el.dataset.src;
      el.removeAttribute("data-lazyload");
    }
  });
  initFooter();

  $(".modal-live-iframe").html($("#live-template").html());
  $(".btn-live").click((e) => {
    if (window.innerWidth > 767) {
      $(".modal-live").toggleClass("opened");
    } else {
      window.open(e.currentTarget.dataset.mobileLink, "_blank");
    }
  });
  $(".btn-close--live").click(() => {
    $(".modal-live").removeClass("opened");
  });
});

function initFooter() {
  const media = window.themeConfigs.mbBreakpoint;

  const toggleDetails = (media) => {
    if (media.matches) {
      $(".footer-details").removeAttr("open");
    } else {
      // .add() là hàm gộp tập hợp của jQuery, không đặt thuộc tính -> trước đây
      // resize từ mobile về desktop làm các cột footer đóng vĩnh viễn.
      $(".footer-details").attr("open", "");
    }
  };
  toggleDetails(media);
  media.addEventListener("change", () => toggleDetails(media));

  $(".footer-details summary").click((e) => {
    if (!media.matches) {
      e.preventDefault();
    }
  });
}