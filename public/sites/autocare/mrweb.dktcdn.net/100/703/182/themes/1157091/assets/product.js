function initReview() {
  if (window.BPR && window.BPR.loadBadges) {
    window.BPR.init();
  }
}
subscribe(window.themeConfigs.productLoaded, () => {
  initReview();
});

// ── Dò form thêm vào giỏ.
// KHÔNG so khớp tuyệt đối [action="/cart/add"]: trong trình tuỳ biến giao diện,
// nền tảng viết lại action thành URL tuyệt đối kèm tham số
// (https://<store>/cart/add?designThemeId=...). Khi đó selector cũ trả null, hàm gọi
// tiếp .querySelector() trên null và ném lỗi giữa chừng luồng đổi biến thể — giá,
// tồn kho và nút mua đứng nguyên, nhìn như theme hỏng. Ngoài site thì action giữ
// nguyên "/cart/add" nên lỗi không lộ ra.
function findCartForm(root) {
  if (!root) return null;
  return (
    root.querySelector("#add-to-cart-form") ||
    root.querySelector('form[action*="/cart/add"]')
  );
}

// ── Hiển thị giá trên card sản phẩm (dùng chung cho khối "thường mua cùng" và card
//    combo). Giữ đúng quy tắc của snippets/product-item-logic.bwt + product-price.bwt:
//    giá 0 = hàng "Liên hệ", khi đó KHÔNG hiện giá gốc gạch ngang lẫn badge giảm giá.
function readPrice(raw, fallback) {
  // parseInt("0") === 0 là falsy nên không được dùng `||` để đặt giá trị mặc định.
  const n = parseInt(raw, 10);
  return Number.isNaN(n) ? fallback : n;
}

function formatVndPrice(price) {
  if (window.MrWeb && typeof window.MrWeb.formatMoney === "function") {
    return window.MrWeb.formatMoney(price, window.themeConfigs.moneyFormat);
  }
  return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}

function applyCardPriceDisplay(cardProduct, price, comparePrice) {
  if (!cardProduct) return;
  const isContactItem = !price || price <= 0;
  const onSale = !isContactItem && comparePrice > price;

  const priceEl = cardProduct.querySelector(".price");
  if (priceEl) {
    priceEl.textContent = isContactItem ? "Liên hệ" : formatVndPrice(price);
  }

  const compareEl = cardProduct.querySelector(".compare-price");
  if (compareEl) {
    if (onSale) compareEl.textContent = formatVndPrice(comparePrice);
    compareEl.classList.toggle("hidden", !onSale);
  }

  const badge = cardProduct.querySelector(".card-product__badges");
  const discountEl = cardProduct.querySelector(".discount-percentage");
  if (badge && discountEl) {
    if (onSale) {
      discountEl.textContent = Math.round(
        ((comparePrice - price) * 100) / comparePrice
      );
    }
    badge.classList.toggle("hidden", !onSale);
  }
}

// Promo box "Khuyến mãi - Ưu đãi": parse cú pháp [coupon="MÃ"] trong nội dung
// (nguồn metafield/rich-text/settings) → render link "Sao chép" tái dùng <copy-button>.
class PromoBox extends HTMLElement {
  // Regex bắt shortcode [coupon="..."], global để hỗ trợ nhiều mã trong 1 promo box
  static COUPON_RE = /\[coupon="([^"]+)"\]/g;

  connectedCallback() {
    const body = this.querySelector(".promo-box__body");
    if (!body) return;
    PromoBox.COUPON_RE.lastIndex = 0;
    if (!PromoBox.COUPON_RE.test(body.innerHTML)) return;
    body.innerHTML = body.innerHTML.replace(PromoBox.COUPON_RE, (_match, rawCode) =>
      PromoBox.renderCopyButton(rawCode.trim())
    );
  }

  // Markup khớp <copy-button> (main.js): cần .copy-button + input[value] chứa mã.
  static renderCopyButton(code) {
    const safeCode = code.replace(/"/g, "&quot;");
    return `<copy-button class="copy-button--inline"><input type="hidden" value="${safeCode}" /><button type="button" class="copy-button" aria-label="Sao chép mã ${safeCode}"><span>Sao chép</span></button></copy-button>`;
  }
}
defineElement("promo-box", PromoBox);
class RelatedProducts extends HTMLElement {
  constructor() {
    super();
    this.productList = this.querySelector(".product-list");
    this.limit = this.dataset.limit || 4;

    // Check if IntersectionObserver is available
    if ("IntersectionObserver" in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.getProducts();
              this.observer.unobserve(this);
            }
          });
        },
        { threshold: 0.1 }
      );

      this.observer.observe(this);
    } else {
      // Fallback for browsers that don't support IntersectionObserver
      this.getProducts();
    }
  }
  renderEmpty() {
    let productList = this.querySelector(".product-list");

    if (this.dataset.emptyContent) {
      productList.innerHTML = `<div class="w-full" style="width:100%">${this.dataset.emptyContent}</div>`;
      this.classList.add("no-products-content");
    } else {
      this.classList.add("hidden", "no-products");
      if (this.closest(".section-products"))
        this.closest(".section-products").classList.add("hidden");
    }
  }
  getProducts() {
    let query = this.dataset.query;
    let productList = this.querySelector(".product-list");
    if (!query) {
      this.renderEmpty();
      return;
    }
    let url = `/search?q=${query}&view=product`;
    if (this.dataset.productType == "row") {
      url = `/search?q=${query}&view=product-row`;
    }
    fetch(url)
      .then((response) => response.text())
      .then((res) => {
        let html = new DOMParser().parseFromString(res, "text/html");
        let limit = this.dataset.limit || 4;

        if (html.querySelector("card-product")) {
          let carousel = this.querySelector("carousel-slider");
          productList.innerHTML = "";
          let cards = Array.from(html.querySelectorAll("card-product")).slice(
            0,
            limit
          );
          // Gom nhiều card vào 1 slide (data-slide-group), mặc định 1 card/slide
          let group = parseInt(this.dataset.slideGroup) || 1;
          for (let i = 0; i < cards.length; i += group) {
            let item = document.createElement("div");
            if (carousel) {
              item.classList.add("embla__slide", "h-inherit");
            }
            cards.slice(i, i + group).forEach((el) => item.appendChild(el));
            productList.appendChild(item);
          }
          this.classList.remove("hidden", "no-products");
          if (this.closest(".section-products"))
            this.closest(".section-products").classList.remove("hidden");
          if (carousel) carousel.init();
          publish(window.themeConfigs.productLoaded);
        } else {
          this.renderEmpty();
        }
      });
  }
}

defineElement("related-products", RelatedProducts);

class FrequentlyBundle extends RelatedProducts {
  constructor() {
    super();
    this.selectedProducts = new Map();
  }

  getProducts() {
    let query = this.dataset.query;
    let productList = this.querySelector(".product-list");

    if (!query) {
      this.renderEmpty();
      return;
    }

    let url = `/search?q=${query}&view=product-frequently-full`;

    fetch(url)
      .then((response) => response.text())
      .then((res) => {
        let html = new DOMParser().parseFromString(res, "text/html");
        let limit = 10;

        // Query from body to handle full HTML documents
        const cards = html.body.querySelectorAll("card-product");

        if (cards.length > 0) {
          let carousel = this.querySelector("carousel-slider");
          productList.innerHTML = "";

          // Get product IDs order from data attribute
          const productIdsString = this.dataset.productIds || '';
          const productIds = productIdsString.split(',').map(id => id.trim());
          const mainProductId = this.dataset.mainProductId;

          // Create a map of productId -> card element
          const cardMap = new Map();
          Array.from(cards).forEach(cardEl => {
            const productId = cardEl.dataset.productId || '';
            if (productId) {
              cardMap.set(productId, cardEl);
            }
          });

          // Sort cards by metafield order, with main product first
          let sortedCards = [];

          // Add main product first if it exists in the results
          if (mainProductId && cardMap.has(mainProductId)) {
            sortedCards.push(cardMap.get(mainProductId));
            cardMap.delete(mainProductId); // Remove to avoid duplication
          }

          // Add remaining products in metafield order
          productIds.forEach(id => {
            if (cardMap.has(id)) {
              sortedCards.push(cardMap.get(id));
            }
          });

          // Render sorted products
          sortedCards
            .slice(0, limit)
            .forEach((cardEl, index) => {
              // Get product data from card-product element
              const productForm = findCartForm(cardEl);
              const variantId = productForm ? productForm.querySelector('[name="variantId"]')?.value : '';
              const productId = cardEl.dataset.productId || '';
              const productTitle = cardEl.querySelector('.card-product__title')?.textContent?.trim() || '';
              const productPrice = cardEl.dataset.price || '0';
              // Sản phẩm hết sạch hàng: vẫn hiện trong carousel để gợi ý, nhưng không cho chọn
              const soldOut = cardEl.dataset.soldOut === 'true';

              // Create wrapper with checkbox
              let wrapper = document.createElement("div");
              wrapper.classList.add("frequently-product-item", "relative", "h-full");
              if (soldOut) wrapper.classList.add("frequently-product-item--sold-out");
              wrapper.dataset.productId = productId;
              wrapper.dataset.variantId = variantId;
              wrapper.dataset.productTitle = productTitle;
              wrapper.dataset.productPrice = productPrice;
              wrapper.dataset.soldOut = soldOut;

              // Add checkbox
              const checkboxDiv = document.createElement("div");
              checkboxDiv.className = "absolute top-2 right-2 z-999";
              const checkbox = document.createElement("input");
              checkbox.type = "checkbox";
              checkbox.className = "frequently-checkbox w-5 h-5 rounded border-2 cursor-pointer";
              if (soldOut) {
                checkbox.disabled = true;
                checkbox.title = "Sản phẩm đã hết hàng";
                checkbox.classList.remove("cursor-pointer");
                checkbox.classList.add("cursor-not-allowed");
              } else if (productId === mainProductId) {
                // Check the main product by default
                checkbox.checked = true;
              }
              checkboxDiv.appendChild(checkbox);

              wrapper.appendChild(checkboxDiv);
              wrapper.appendChild(cardEl);

              // Create slide
              let slide = document.createElement("div");
              slide.classList.add("embla__slide", "pl-2", "md:pl-4", "w-[65.5%]", "md:w-1/3", "lg:w-1/4", "flex-shrink-0", "flex-grow-0", "h-inherit");
              slide.appendChild(wrapper);

              productList.appendChild(slide);
            });

          this.classList.remove("hidden", "no-products");
          if (this.closest(".section-frequently-bought"))
            this.closest(".section-frequently-bought").classList.remove("hidden");

          if (carousel) carousel.init();

          // Setup functionality
          this.setupCheckboxListeners();
          this.updateCart();

          publish(window.themeConfigs.productLoaded);
        } else {
          this.renderEmpty();
        }
      })
      .catch((err) => {
        console.error('FrequentlyBundle error:', err);
        this.renderEmpty();
      });
  }

  renderEmpty() {
    if (this.closest(".section-frequently-bought"))
      this.closest(".section-frequently-bought").classList.add("hidden");
  }

  setupCheckboxListeners() {
    const checkboxes = this.querySelectorAll(".frequently-checkbox");
    checkboxes.forEach((checkbox) => {
      checkbox.addEventListener("change", () => this.updateCart());
    });

    // Add listeners to variant selectors
    const variantSelects = this.querySelectorAll(".product-selected");
    variantSelects.forEach((select) => {
      select.addEventListener("change", () => this.updateCart());
    });

    const addToCartBtn = this.querySelector(".frequently-add-to-cart");
    if (addToCartBtn) {
      addToCartBtn.addEventListener("click", () => this.addAllToCart());
    }
  }

  updateCart() {
    const checkboxes = this.querySelectorAll(".frequently-checkbox:checked");
    const selectedItems = this.querySelector(".frequently-selected-items");
    const totalPriceEl = this.querySelector(".frequently-total-price");
    const addToCartBtn = this.querySelector(".frequently-add-to-cart");

    this.selectedProducts.clear();
    let totalPrice = 0;

    const formatPrice = (price) => {
      const format = window.themeConfigs.moneyFormat || "{{amount}}₫";
      if (window.MrWeb && typeof MrWeb.formatMoney === 'function') {
        return MrWeb.formatMoney(price, format);
      }
      // Fallback formatting: 1.000.000₫
      return new Intl.NumberFormat('vi-VN').format(price) + '₫';
    };

    const updateProductPrices = (item, isChecked) => {
      const cardProduct = item.querySelector("card-product");
      const variantSelect = cardProduct?.querySelector(".product-selected");
      let currentPrice = parseInt(item.dataset.productPrice) || 0;
      let currentComparePrice = 0;
      let variantText = '';
      let variantId = item.dataset.variantId;

      if (variantSelect) {
        if (variantSelect.tagName === 'SELECT') {
          // Khi mọi <option> đều disabled (hết hàng toàn bộ) trình duyệt đặt
          // selectedIndex = -1 -> selectedOption undefined. Fallback về option đầu
          // để không ném lỗi làm sập cả block "thường mua cùng".
          const selectedOption = variantSelect.options[variantSelect.selectedIndex] || variantSelect.options[0];
          if (selectedOption) {
            // Phải trim: <option> render {{ variant.title }} trên dòng riêng nên textContent
            // dính \n + khoảng trắng. Khi ghép vào `(${variant})` sẽ thành "( ... )" và
            // khoảng trắng trước dấu ) tạo điểm ngắt dòng -> dấu ) bị rớt xuống hàng riêng.
            variantText = selectedOption.textContent.trim();
            // KHÔNG dùng `|| currentPrice`: parseInt("0") === 0 là falsy nên biến thể
            // giá 0 (hàng "Liên hệ") sẽ bị bỏ qua và giữ nguyên giá cũ.
            currentPrice = readPrice(selectedOption.dataset.price, currentPrice);
            currentComparePrice = readPrice(selectedOption.dataset.comparePrice, 0);
            variantId = selectedOption.value;
          }
        } else {
          // Hidden input case
          currentPrice = readPrice(variantSelect.dataset.price, currentPrice);
          currentComparePrice = readPrice(variantSelect.dataset.comparePrice, 0);
          variantId = variantSelect.value;
        }
      }

      // Giá / giá gốc / badge dùng chung một quy tắc với card combo (xem
      // applyCardPriceDisplay ở đầu file): giá 0 => "Liên hệ", không badge.
      applyCardPriceDisplay(cardProduct, currentPrice, currentComparePrice);

      return {
        id: item.dataset.productId,
        variantId: variantId,
        title: item.dataset.productTitle,
        price: currentPrice,
        variant: variantText
      };
    };

    checkboxes.forEach((checkbox) => {
      const item = checkbox.closest(".frequently-product-item");
      const productData = updateProductPrices(item, true);
      this.selectedProducts.set(productData.id, productData);
      totalPrice += productData.price;
    });

    // Update prices of unchecked items as well
    const allItems = this.querySelectorAll(".frequently-product-item");
    allItems.forEach(item => {
      const checkbox = item.querySelector(".frequently-checkbox");
      if (!checkbox.checked) {
        updateProductPrices(item, false);
      }
    });

    // Update selected items display
    selectedItems.innerHTML = "";
    this.selectedProducts.forEach((product) => {
      const itemEl = document.createElement("div");
      itemEl.className = "mb-3";
      itemEl.innerHTML = `
        <div class="flex items-start gap-2">
          <svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
          <div class="flex-1">
            <div class="font-medium text-sm line-clamp-2">${product.title}</div>
            ${product.variant ? `<div class="text-xs text-neutral-300 mt-1">(${product.variant})</div>` : ''}
          </div>
        </div>
      `;
      selectedItems.appendChild(itemEl);
    });

    // Update total price
    totalPriceEl.textContent = formatPrice(totalPrice);

    // Enable/disable button
    addToCartBtn.disabled = this.selectedProducts.size === 0;
  }

  addAllToCart() {
    const addToCartBtn = this.querySelector(".frequently-add-to-cart");
    if (addToCartBtn.disabled || addToCartBtn.classList.contains("loading")) return;

    // Get all checked products
    const checkedItems = this.querySelectorAll(".frequently-checkbox:checked");
    if (checkedItems.length === 0) return;

    addToCartBtn.classList.add("loading");

    // Collect variant IDs from checked products
    const variantIds = [];
    checkedItems.forEach((checkbox) => {
      const item = checkbox.closest(".frequently-product-item");
      const cardProduct = item.querySelector("card-product");

      // Try to get variant from select dropdown (if product has variants)
      const variantSelect = cardProduct?.querySelector(".product-selected");
      if (variantSelect) {
        variantIds.push(variantSelect.value);
      } else {
        // If no select, get from data attribute (single variant product)
        const variantId = item.dataset.variantId;
        if (variantId) variantIds.push(variantId);
      }
    });

    if (variantIds.length === 0) {
      addToCartBtn.classList.remove("loading");
      return;
    }

    const { addToCartAction, productAddEvent } = window.themeConfigs;

    // Add each product individually using Promise.all (same as bundle)
    const requests = variantIds.map((id) => {
      const formData = new URLSearchParams();
      formData.append("variantId", id);
      formData.append("quantity", 1);
      return fetch("/cart/add.js", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        },
        body: formData.toString(),
      }).then((res) => res.json());
    });

    Promise.all(requests)
      .then((responses) => {
        publish(productAddEvent, {
          data: responses,
          action: addToCartAction,
        });
        addToCartBtn.classList.remove("loading");
      })
      .catch((err) => {
        addToCartBtn.classList.remove("loading");
        publish(window.themeConfigs.error, { error: err });
      });
  }
}

defineElement("frequently-bundle", FrequentlyBundle);

subscribe(window.themeConfigs.firstInteraction, () => {
  class RecentviewProducts extends RelatedProducts {
    constructor() {
      super();
      this.dataset.query = this.getQueryStorage() || "";
      this.getProducts();
    }
    getQueryStorage() {
      let query = "";
      let storage =
        JSON.parse(localStorage.getItem(window.themeConfigs.recentStorage)) ||
        [];

      if (storage && storage.length && Array.isArray(storage)) {
        let productId = this.dataset.product;
        if (productId) {
          storage = storage.filter((item) => item !== productId);
        }
        query = "(id:" + storage.join(" OR id:") + ")";
      }
      return query;
    }
  }
  defineElement("recentview-products", RecentviewProducts);

  class MediaGallery extends EmblaComponent {
    constructor() {
      super();
      this.mql = window.themeConfigs.mbBreakpoint;
    }
    connectedCallback() {
      this.init(this.mql);
      this.mql.addEventListener("change", this.init.bind(this));
      this.querySelectorAll("img").forEach((el) =>
        el.removeAttribute("loading")
      );
      if (this.querySelector(".swiper-spotlight")) {
        this.querySelectorAll(".swiper-spotlight").forEach((el) =>
          el.addEventListener("click", () => {
            this.lightBox(el);
          })
        );
      }
    }
    disconnectedCallback() {
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
      }
    }
    slideTo(index) {
      this.mainGallery && this.mainGallery.scrollTo(index);
      if (!this.mainGallery && this.dataset.vertical) {
        // Kiểm tra index của item và sử dụng scroll thông thường tới nó với selector '.swipe-mobile__item'
        const items = this.querySelectorAll(".swipe-tablet__item");
        if (typeof index == undefined) return;
        if (items && items.length > index) {
          const targetItem = items[index];
          let container = this.querySelector(".swipe-tablet");
          if (targetItem && typeof targetItem.scrollIntoView === "function") {
            const offset = 12; // Đổi giá trị offset này nếu cần (đơn vị px)
            const rect = targetItem.getBoundingClientRect();
            const absoluteElementTop = rect.top + window.pageYOffset;
            const offsetPosition = absoluteElementTop - offset;
            if (container && window.matchMedia("(max-width: 992px)").matches) {
              container.scrollTo({
                left: targetItem.offsetLeft,
                behavior: "smooth",
              });
            } else {
              window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
              });
            }
          }
        }
      }
    }
    lightBox(el) {
      let index = parseInt(el.dataset.index) + 1;
      if (!Spotlight) return;
      let imageList = Array.from(
        this.querySelectorAll(".swiper-spotlight")
      ).map((el) => {
        let src = el.dataset.src;
        if (el.dataset.video) {
          let src = el.dataset.video;
          return {
            media: "node",
            src: (function () {
              const video = document.createElement("video");
              video.classList.add("aspect-video", "container");
              video.src = src;
              video.dataset.src = video.src;
              video.width = 560;
              video.height = 315;
              video.controls = true;
              video.autoplay = true;
              video.autoplay = true;
              return video;
            })(),
          };
        }
        if (src.includes("youtube")) {
          return {
            media: "node",
            src: (function () {
              const iframe = document.createElement("iframe");
              iframe.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
              iframe.classList.add("aspect-video", "iframe", "container");
              iframe.src = src;
              iframe.dataset.src = iframe.src;
              iframe.wdith = 560;
              iframe.height = 315;
              iframe.frameborder = "0";
              iframe.allowfullscreen = true;

              return iframe;
            })(),
          };
        }
        return {
          src: el.dataset.src,
        };
      });
      Spotlight.show(imageList, {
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
    init() {
      this.elements = {
        thumbnails: this.querySelector('[id^="GalleryThumbnails"]'),
        mainGallery: this.querySelector('[id^="GalleryMain"]'),
      };
      this.prevBtnNode = this.querySelector(".embla__button--prev");
      this.nextBtnNode = this.querySelector(".embla__button--next");

      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      let isVertical = this.dataset.vertical;

      // Force horizontal mode on mobile
      if (isMobile) {
        isVertical = false;
      }

      // if (isVertical) return; 
      const OPTIONS = {};
      const OPTIONS_THUMBS = {
        containScroll: "keepSnaps",
        dragFree: true,
        axis: isVertical ? "y" : "x",
      };
      if (!this.elements.mainGallery) return;

      this.elements.mainGallery
        .querySelectorAll(".embla__slide")
        .forEach((slide, index) => {
          slide.dataset.index = index;
        });
      const viewportNodeMainCarousel =
        this.elements.mainGallery.querySelector(".embla__viewport");

      const emblaApiMain = EmblaCarousel(viewportNodeMainCarousel, OPTIONS);
      if (this.elements.thumbnails) {
        // sync height if vertical (desktop only)
        if (isVertical && !isMobile) {
          const syncThumbsHeight = () => {
            if (this.elements.mainGallery) {
              const mainHeight = this.elements.mainGallery.getBoundingClientRect().height;
              if (mainHeight > 0) {
                this.elements.thumbnails.style.height = mainHeight + "px";
                if (this.elements.thumbnails.parentElement) {
                  this.elements.thumbnails.parentElement.style.height = "";
                }
              }
            }
          };

          // Use ResizeObserver for more robust height syncing (esp. for modals/AJAX)
          if (window.ResizeObserver) {
            const slide = this.elements.mainGallery.querySelector(".embla__slide");
            if (slide) {
              this.resizeObserver = new ResizeObserver(() => syncThumbsHeight());
              this.resizeObserver.observe(slide);
            }
          }

          window.addEventListener("resize", syncThumbsHeight);
          // Initial sync
          syncThumbsHeight();

          // Re-sync after image loads to be sure
          const firstImg = this.elements.mainGallery.querySelector("img");
          if (firstImg) {
            if (firstImg.complete) {
              syncThumbsHeight();
            } else {
              firstImg.addEventListener("load", syncThumbsHeight);
            }
          }

          emblaApiMain.on("reInit", syncThumbsHeight);
          emblaApiMain.on("select", syncThumbsHeight);
        }

        const viewportNodeThumbCarousel =
          this.elements.thumbnails.querySelector(".embla__viewport");
        const emblaApiThumb = EmblaCarousel(
          viewportNodeThumbCarousel,
          OPTIONS_THUMBS
        );
        const removeThumbBtnsClickHandlers = this.addThumbBtnsClickHandlers(
          emblaApiMain,
          emblaApiThumb
        );
        const removeToggleThumbBtnsActive = this.addToggleThumbBtnsActive(
          emblaApiMain,
          emblaApiThumb
        );
        emblaApiThumb
          .on("destroy", removeThumbBtnsClickHandlers)
          .on("destroy", removeToggleThumbBtnsActive);
        this.addPrevNextBtnsClickHandlers(
          emblaApiMain,
          this.prevBtnNode,
          this.nextBtnNode
        );
        emblaApiMain
          .on("destroy", removeThumbBtnsClickHandlers)
          .on("destroy", removeToggleThumbBtnsActive);
      }
      this.mainGallery = emblaApiMain;
    }
  }
  defineElement("media-gallery", MediaGallery);

  class ProductForm extends HTMLElement {
    constructor() {
      super();
      this.form = findCartForm(this);
      this.checkoutButton = this.querySelector('[name="buynow"]');
      this.addToCartButton = this.querySelector('[name="addtocart"]');
      this.checkoutButton &&
        this.checkoutButton.addEventListener("click", () => {
          this.checkout = true;
        });
      this.addToCartButton &&
        this.addToCartButton.addEventListener("click", () => {
          this.checkout = false;
        });
      this.form.addEventListener("submit", this.onSubmit.bind(this));
    }
    toggleLoading(loading) {
      const button = this.checkout ? this.checkoutButton : this.addToCartButton;

      if (loading) {
        button.classList.add("loading");
      } else {
        button.classList.remove("loading");
      }
    }
    onSubmit(e) {
      e.preventDefault();
      this.toggleLoading(true);
      const data = serializeForm(this.form, true);
      const url = this.form.action;
      const { addToCartAction, productAddEvent, buyNowAll } = window.themeConfigs;
      if (this.checkout && !buyNowAll) {
        const formData = new FormData(this.form)
        window.location.href = `/cart/${formData.get("variantId")}:${formData.get("quantity")}`
        this.toggleLoading(false);
        return;
      }
      fetch("/cart/add.js", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        },
        body: data,
      })
        .then((res) => res.json())
        .then((response) => {
          publish(productAddEvent, {
            data: response,
            action: this.checkout ? "buynow" : addToCartAction,
          });
          this.toggleLoading(false);
        })
        .catch((err) => {
          this.toggleLoading(false);
          publish(window.themeConfigs.error, {
            error: err,
          });
        });
    }
  }
  defineElement("product-form", ProductForm);

  class VariantPicker extends HTMLElement {
    constructor() {
      super();
      this.addEventListener("change", this.onVariantChange);
      this.section = this.closest(`#main-product-${this.dataset.id}`);
      let productData = this.section.querySelector(
        '[data-type="product-json"]'
      ).textContent;
      this.productData = JSON.parse(productData);
      this.variantData = this.productData.variants;
      this.updateOptions();
      this.updateCurrentVariant();
      this.updateOptionStatus();

      // this.querySelectorAll("label").forEach((el) =>
      //   el.addEventListener("click", this.updateGallery.bind(this))
      // );
    }
    connectedCallback() {
      subscribe(window.themeConfigs.quickViewShow, () => {
        let otherVariants = document.querySelectorAll(
          `variant-picker[data-id="${this.dataset.id}"]`
        );
        if (otherVariants && otherVariants.length > 1) {
          otherVariants.forEach((variantPicker) => {
            this.syncOptions(variantPicker, this);
          });
        }
      });
      this.abortController = new AbortController();
    }
    disconnectedCallback() {
      this.abortController.abort();
    }
    onVariantChange(e) {
      this.updateOptions(e);
      this.updateCurrentVariant();
      this.updateOptionStatus();

      if (!this.currentVariant) {
        // Không có biến thể khớp: ẩn form mua hàng nhưng vẫn phải hiện nhãn "Hết hàng"
        // (tham số 2 = true sẽ ẩn cả cụm .product-cta nên khách không thấy gì).
        this.updateButtons(true, false, false);
        this.updatePrice(
          `  <span class="price-contact text-h4 text-error"> Liên hệ </span>`
        );
      } else {
        document
          .querySelectorAll(
            `variant-picker:not(#${this.id})[data-id="${this.dataset.id}"]`
          )
          .forEach((variantPicker) => {
            this.syncOptions(this, variantPicker);
          });
        this.updateVariantInput();
        this.updateProductInfo();
        this.updateGallery();
      }
    }
    updateButtons(disabled, hide, notsoldout) {
      let productCtaGroup = this.section.querySelector(".product-cta");
      let form = findCartForm(this.section);
      let croCta = document.querySelector(
        `.cro-btn-item  [data-product-id="${this.productData.id}"]`
      );
      let soldoutBadge = productCtaGroup.querySelector(".btn--soldout");
      if (notsoldout) {
        soldoutBadge.classList.add("hidden");
      } else {
        soldoutBadge.classList.remove("hidden");
      }
      // Nhãn "Hết hàng" và form mua hàng loại trừ nhau. Chỉ trạng thái đặt trước
      // (.btn--preorder) mới được hiện đồng thời nhãn + nút mua.
      if (!notsoldout && !soldoutBadge.classList.contains("btn--preorder")) {
        disabled = true;
      }
      if (disabled) {
        form.classList.add("hidden");
      } else {
        form.classList.remove("hidden");
      }

      if (hide) {
        productCtaGroup.classList.add("hidden");
      } else {
        productCtaGroup.classList.remove("hidden");
      }
      if (croCta) {
        croCta.innerHTML = !notsoldout
          ? "Hết hàng"
          : disabled
            ? "Liên hệ"
            : "Thêm vào giỏ";
      }
    }
    updatePrice(priceBox) {
      this.section.querySelector(".price-box").innerHTML = priceBox;
    }
    updateProductInfo() {
      if (this.abortController) {
        this.abortController.abort();
      }
      this.abortController = new AbortController();
      this.section.classList.add("loading");
      fetch(
        `/${this.productData.alias}?variantId=${this.currentVariant.id}&view=quickview`,
        { signal: this.abortController.signal }
      )
        .then((response) => response.text())
        .then((res) => {
          setTimeout(() => this.section.classList.remove("loading"), 300);

          let html = new DOMParser().parseFromString(res, "text/html");
          let replaceSelectors = [
            ".group-status",
            ".price-box",
            ".inventory-status",
            ".combo-tier-picker",
          ];
          let quantityInput = this.section.querySelector(
            ".product-quantity input"
          );
          let soldout = html.querySelector(".btn--soldout");
          let productCtaGroup = html.querySelector(".product-cta");
          let form = findCartForm(html);
          let installment = html.querySelector(".installment-button");

          replaceSelectors.forEach((el) => {
            if (!this.section.querySelector(el)) return;
            this.section.querySelector(el).innerHTML = html.querySelector(el)
              ? html.querySelector(el).innerHTML
              : "";
          });

          this.updateButtons(
            form.classList.contains("hidden"),
            productCtaGroup.classList.contains("hidden"),
            soldout.classList.contains("hidden")
          );
          quantityInput.max = html
            .querySelector(".product-quantity input")
            .getAttribute("max");
          if (installment) {
            const installmentButton = this.section.querySelector(
              ".installment-button"
            );
            installmentButton.classList.toggle(
              "hidden",
              installment.classList.contains("hidden")
            );
          }
          publish(window.themeConfigs.variantChanged, {
            target: this,
            data: html,
          });
        })
        .catch((err) => {
          this.section.classList.remove("loading");
          publish(window.themeConfigs.error, {
            error: err,
          });
        });
    }
    updateGallery() {
      let gallery = this.section.querySelector("media-gallery");
      if (this.currentVariant && this.currentVariant.image && gallery) {
        let src = this.currentVariant.image.src;
        let image = gallery.querySelector(`[data-href="${src}"]`);
        if (!image || !src) return;
        let index = image.dataset.index;
        gallery.slideTo && gallery.slideTo(index);
      }
    }
    updateVariantInput() {
      let form = findCartForm(this.section);
      let input = form.querySelector('[name="variantId"]');
      input.value = this.currentVariant.id;
    }
    updateCurrentVariant() {
      this.currentVariant = this.variantData.find((variant) => {
        return !variant.options
          .map((option, index) => {
            return this.options[index] === option;
          })
          .includes(false);
      });
    }
    syncOptions(variantPicker, variantPickerUpdate) {
      const fieldsets = Array.from(variantPicker.querySelectorAll(".fieldset"));
      const _this = variantPickerUpdate;
      if (
        variantPicker.currentVariant &&
        _this.currentVariant &&
        _this.currentVariant.id == variantPicker.currentVariant.id
      )
        return;
      fieldsets.map((fieldset) => {
        let radio = fieldset.querySelector("input:checked");
        let name = fieldset.dataset.option;
        if (radio && radio.value) {
          let checkbox = _this.querySelector(
            `.fieldset[data-option="${name}"] input[value="${radio.value}"]`
          );
          if (checkbox) checkbox.checked = true;
        }
      });
      _this.onVariantChange();
    }
    updateOptions(e) {
      const fieldsets = Array.from(this.querySelectorAll(".fieldset"));
      this.options = fieldsets.map((fieldset) => {
        if (fieldset.querySelector("input:checked")) {
          fieldset.classList.add("selected");
          let option = fieldset.dataset.option;
          this.querySelectorAll(
            `.currentSelected[data-index="${option}"]`
          ).forEach((el) => {
            el.innerHTML = fieldset.querySelector("input:checked").value;
          });
          return Array.from(fieldset.querySelectorAll("input")).find(
            (radio) => radio.checked
          ).value;
        } else {
          fieldset.classList.remove("selected");
        }
      });
    }
    updateOptionStatus() {
      // lấy tất cả variant có giá trị như option1 đang được chọn
      const option1Selected = this.querySelector(":checked").value;
      const variantOption1 = this.variantData.filter((variant) => {
        return variant.option1 == option1Selected;
      });
      const inputWrappers = [
        ...this.querySelectorAll(".variant-picker__input"),
      ];
      // loop qua các option khác option1
      inputWrappers.forEach((option, index) => {
        if (index === 0) return;
        // lấy các  option trong đó
        const optionInputs = [
          ...option.querySelectorAll('input[type="radio"]'),
        ];
        // lấy giá trị của option trước đó đang được chọn
        let previousOption =
          inputWrappers[index - 1].querySelector(":checked").value;
        // lấy ra danh sách những giá trị có variant còn hàng từ danh sách option1
        const availableOptions = variantOption1
          .filter(
            (variant) =>
              variant.available && variant[`option${index}`] === previousOption
          )
          .map((variantOption) => variantOption[`option${index + 1}`]);
        optionInputs.forEach((input) => {
          if (availableOptions.includes(input.value)) {
            input.classList.remove("disabled");
          } else {
            input.classList.add("disabled");
          }
        });
      });
    }
  }

  defineElement("variant-picker", VariantPicker);

  class CardProduct extends HTMLElement {
    constructor() {
      super();
      this.form = this.querySelector("form");
      this.addToCartBtn = this.querySelector(".add_to_cart");
      if (this.addToCartBtn) {
        this.addToCartBtn.addEventListener("click", this.onClick.bind(this));
      }
      this.addEventListener("click", (e) => {
        e.stopPropagation();
      });

      this.form.addEventListener("submit", (e) => e.preventDefault());
      this.querySelectorAll(".card-product__option").forEach((el) => {
        el.addEventListener("click", this.onVariantClick.bind(this));
      });

      const variantSelect = this.querySelector("select.product-selected");
      if (variantSelect) {
        variantSelect.addEventListener(
          "change",
          this.onVariantSelectChange.bind(this)
        );
      }
    }

    onVariantClick(e) {
      e.preventDefault();
      e.stopPropagation();
      const data = e.currentTarget.dataset;

      // Card ngang không bọc ảnh trong <picture> và trước đây thiếu class
      // .card-product__image → querySelector trả null và ném lỗi. Guard cả hai.
      const image = data.image;
      if (image) {
        const imgEl = this.querySelector(".card-product__image");
        if (imgEl) {
          imgEl.src = image;
          const picture = imgEl.closest("picture");
          const source = picture && picture.querySelector("source");
          if (source) source.srcset = image;
        }
      }

      // Đổi swatch phải cập nhật CẢ GIÁ (giống onVariantSelectChange), không chỉ ảnh.
      // data-price rỗng = không xác định được biến thể của swatch → giữ nguyên giá đang hiện,
      // không hạ về 0 (0 mang nghĩa hàng "Liên hệ").
      if (data.price !== undefined && data.price !== "") {
        applyCardPriceDisplay(
          this,
          readPrice(data.price, 0),
          readPrice(data.comparePrice, 0)
        );
      }
    }

    onVariantSelectChange(e) {
      const option = e.currentTarget.selectedOptions[0];
      if (!option) return;

      // Đổi biến thể phải cập nhật CẢ GIÁ, không chỉ ảnh. Trước đây chỉ đổi ảnh nên
      // chọn biến thể khác giá xong card vẫn hiện giá của biến thể đầu.
      applyCardPriceDisplay(
        this,
        readPrice(option.dataset.price, 0),
        readPrice(option.dataset.comparePrice, 0)
      );

      const image = option.dataset.image;
      const imgEl = this.querySelector(".card-product-bundle__image");
      if (!image || !imgEl) return;
      imgEl.src = image;
      const source = imgEl.closest("picture")?.querySelector("source");
      if (source) source.srcset = image;
    }
    onClick(e) {
      e.preventDefault();
      let button = e.currentTarget;
      let action = button.dataset.action;
      switch (action) {
        case "quickview":
          this.openQuickview(button);
          break;
        case "detail":
          window.location.href = button.dataset.product;
          break;
        case "addtocart":
          this.addToCart(e);
          break;
      }
    }
    openQuickview(button) {
      const quickview = document.querySelector(button.dataset.portal);

      const isFopSection = this.closest("fop-section") !== null;

      quickview.setAttribute("data-from-fop", isFopSection ? "true" : "false");
      quickview.show(button);
    }
    addToCart(e) {
      e.preventDefault();
      const data = serializeForm(this.form, true);
      const { addToCartAction, productAddEvent } = window.themeConfigs;
      const button = e.currentTarget;
      if (button.classList.contains("loading")) {
        return;
      }
      button.classList.add("loading");

      fetch("/cart/add.js", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        },
        body: data,
      })
        .then((res) => res.json())
        .then((response) => {
          publish(productAddEvent, {
            data: response,
            action: addToCartAction,
            element: button,
          });
          button.classList.remove("loading");
        })
        .catch((err) => {
          button.classList.remove("loading");
          publish(window.themeConfigs.error, {
            error: err,
          });
        });
    }
  }
  defineElement("card-product", CardProduct);

  class QuickView extends PortalComponent {
    constructor() {
      super();
      this.mql = window.themeConfigs.mbBreakpoint;
      this.mql.addEventListener("change", (media) =>
        this.changAnimationType(media)
      );
      this.changAnimationType(this.mql);
    }
    changAnimationType(media) {
      this.dataset.animation = media.matches
        ? "slide-in-bottom"
        : "scale-in-hor-left";
    }
    loadProduct() {
      if (!this.url) return;
      const inner = this.querySelector(".portal-inner");
      inner.classList.add("loading");
      fetch(this.url)
        .then((response) => response.text())
        .then((res) => {
          inner.classList.remove("loading");
          // SP dùng khung giao diện riêng (vd product.service): MrWeb không có
          // template quickview riêng cho khung đó nên fetch ?view=quickview
          // âm thầm trả về NGUYÊN trang chi tiết đầy đủ (có <body>, khác bản
          // rút gọn layout:none của SP thường không có thẻ này). Dọn các khối
          // chỉ dành cho trang đầy đủ (được Liquid ẩn bằng `unless template
          // contains 'quickview'` — điều kiện đó không đúng trong ca fallback
          // này) để quickview SP dịch vụ giống SP thường, không dư thành phần.
          const isFullPageFallback = res.indexOf("<body") !== -1;
          let html = new DOMParser().parseFromString(res, "text/html");
          const productForm = html.querySelector("product-form");
          if (isFullPageFallback && productForm) {
            productForm
              .querySelectorAll(
                ".promo-box, .coupon-box, .product-details-tabs-accordions, .section-product-video-review, .ega-policy-block, .social-share-group, product-tooltip-drawer"
              )
              .forEach((el) => el.remove());
          }
          this.querySelector(".portal-inner .product-wrapper").innerHTML =
            productForm.outerHTML;
          this.initScrollHint();
          publish(window.themeConfigs.productLoaded);
          publish(window.themeConfigs.quickViewShow);
        })
        .catch((err) => {
          inner.classList.remove("loading");
          publish(window.themeConfigs.error, {
            error: err,
          });
        });
    }
    // Cột thông tin bên phải cuộn được (overflow-auto trên div con của
    // .product-form-wrapper) nhưng không có dấu hiệu gì cho biết còn nội
    // dung bên dưới — macOS ẩn scrollbar mặc định + nội dung cắt ngay mép
    // khung nên nhìn như bị đứng. Gắn dải mờ gợi ý (.has-more-below trong
    // quickview.css) và tự cập nhật khi cuộn hoặc khi nội dung đổi cao
    // (đổi variant/combo fetch lại HTML rồi thay innerHTML từng phần).
    initScrollHint() {
      const wrap = this.querySelector(".product-form-wrapper");
      const scroller = wrap && wrap.firstElementChild;
      if (!wrap || !scroller) return;
      if (this._scrollHintScroller === scroller) return;
      this._scrollHintScroller = scroller;
      const update = () => {
        const hasMore =
          scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop >
          1;
        wrap.classList.toggle("has-more-below", hasMore);
      };
      scroller.addEventListener("scroll", update);
      if (this._scrollHintObserver) this._scrollHintObserver.disconnect();
      this._scrollHintObserver = new ResizeObserver(update);
      this._scrollHintObserver.observe(scroller);
      update();
    }
    show(opener) {
      let url = opener.dataset.product + "/?view=quickview";
      if (this.url != url) {
        this.url = url;
        this.querySelector(".portal-inner .product-wrapper").innerHTML = "";
        this.loadProduct();
      }

      super.show(opener);
    }
    hide() {
      super.hide();
    }
  }

  defineElement("quick-view", QuickView);
});

class CompareButton extends PortalOpener {
  constructor() {
    super();
    this.storageKey = window.themeConfigs.compareProStorage;
    this.eventUpdate = window.themeConfigs.copmareProUpdate;
    this.updateText();
  }
  connectedCallback() {
    this.buttonSubsciber = subscribe(this.eventUpdate, (e) => {
      let data = e.data;
      this.updateText(data);
    });
  }
  disconnectedCallback() {
    if (this.buttonSubsciber) {
      this.buttonSubsciber();
    }
  }
  getStorage() {
    return JSON.parse(localStorage.getItem(this.storageKey)) || [];
  }
  updateText(data) {
    let label = this.button.querySelector("span");
    const productId = this.button.dataset.product;
    let compareProducts = data || this.getStorage();
    label.textContent =
      compareProducts.indexOf(productId) > -1 ? "Đã thêm so sánh" : "So sánh";
  }
  updateStorage() {
    let compareProducts = this.getStorage();
    const productId = this.button.dataset.product;
    if (compareProducts.indexOf(productId) === -1) {
      if (compareProducts.length >= 3) {
        compareProducts.pop();
      }
      compareProducts.unshift(productId);
      localStorage.setItem(this.storageKey, JSON.stringify(compareProducts));
    }

    publish(this.eventUpdate, {
      data: compareProducts,
    });
  }
  onClick(e) {
    const type = this.button.dataset.productType;
    if (document.querySelector("compare-qv.loading")) return;
    if (
      document.querySelector(".compare-product") &&
      !document.querySelector(`.compare-product[data-product-type="${type}"]`)
    ) {
      publish(window.themeConfigs.error, {
        error: {
          message: "Sản phẩm bạn đang so sánh không cùng loại",
        },
      });
      return;
    }
    this.updateStorage();
    super.onClick(e);
  }
}

defineElement("compare-button", CompareButton);

class CompareQV extends PortalComponent {
  constructor() {
    super();
    this.storageKey = window.themeConfigs.compareProStorage;
    this.eventUpdate = window.themeConfigs.copmareProUpdate;
  }
  connectedCallback() {
    super.connectedCallback();
    subscribe(this.eventUpdate, (e) => {
      this.getProductCompare();
    });
    this.getProductCompare();
  }
  getStorage() {
    return JSON.parse(localStorage.getItem(this.storageKey)) || [];
  }
  getProductCompare() {
    let compareProducts = this.getStorage();
    if (compareProducts && compareProducts.length) {
      const searchTerm = "(id:" + compareProducts.join(" OR id:") + ")";
      this.classList.add("loading");
      fetch(`/search?q=${searchTerm}&view=compare-item`)
        .then((resposne) => resposne.text())
        .then((res) => {
          this.classList.remove("loading");
          let html = new DOMParser().parseFromString(res, "text/html");
          if (html.querySelector(".compare-product__qv-item")) {
            this.querySelector(".compare-product-list").innerHTML = res;
            this.initEvent();
            let numberPro = html.querySelectorAll(".compare-product").length;
            document.querySelector(".compare-count").textContent =
              "(" + numberPro + ")";
            this.toggelFloatButn(true);
          } else {
            this.hide();
            this.toggelFloatButn(false);
          }
        })
        .catch((err) => {
          this.classList.remove("loading");
          publish(window.themeConfigs.error, {
            error: err,
          });
        });
    } else {
      this.hide();
      this.toggelFloatButn(false);
      this.querySelector(".compare-product-list").innerHTML = "";
    }
  }
  toggelFloatButn(show) {
    if (!document.querySelector(".compare-opener")) return;
    if (show) {
      document.querySelector(".compare-opener").classList.remove("hidden");
    } else {
      document.querySelector(".compare-opener").classList.add("hidden");
      document.querySelector(".compare-count").textContent = 0;
    }
  }
  initEvent() {
    this.querySelectorAll(".compare-product__qv-remove").forEach((el) => {
      el.addEventListener("click", this.removeItem.bind(this));
    });
    this.querySelector(".js-compare-product-remove-all").addEventListener(
      "click",
      this.removeAll.bind(this)
    );
  }

  removeItem(e) {
    const id = e.currentTarget.dataset.id;
    const newCompareList = this.getStorage();
    if (newCompareList.indexOf(id) > -1) {
      newCompareList.splice(newCompareList.indexOf(id), 1);
      localStorage.setItem(this.storageKey, JSON.stringify(newCompareList));

      publish(this.eventUpdate, {
        data: newCompareList,
      });
    }
  }
  removeAll() {
    localStorage.setItem(this.storageKey, JSON.stringify([]));
    publish(this.eventUpdate, {
      data: [],
    });
  }

  show() {
    this.getProductCompare();
    super.show();
  }
}

defineElement("compare-qv", CompareQV);

class FeaturedProduct extends HTMLElement {
  constructor() {
    super();
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.loadProduct();
            this.observer.disconnect(); // Stop observing after attribute removal
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "100px",
      }
    );
    this.observer.observe(this);
  }
  loadProduct() {
    if (!this.dataset.url) return;
    this.classList.add("loading");
    fetch(this.dataset.url)
      .then((response) => response.text())
      .then((res) => {
        this.classList.remove("loading");
        let html = new DOMParser().parseFromString(res, "text/html");
        if (html.querySelector(".main-product")) {
          $(this).html(html.querySelector(".main-product").outerHTML);
          publish(window.themeConfigs.productLoaded);
        }
      })
      .catch((err) => {
        this.classList.remove("loading");
        publish(window.themeConfigs.error, {
          error: err,
        });
      });
  }
}

defineElement("featured-product", FeaturedProduct);

class SizeChartModal extends PortalComponent {
  constructor() {
    super();
    this.sizeChartData = {}; // Store parsed size chart data by product type
    this.currentProductType = null;
  }

  show(opener) {
    this.classList.add("loading");
    let productType = opener.dataset.productType;
    if (!this.contentLoaded) {
      this.loadContent(productType);
    } else {
      this.setProductType(productType);
    }
    super.show(opener);
  }

  loadContent(productType) {
    let page = '/' + this.dataset.page + "?view=data";
    fetch(page)
      .then((res) => res.text())
      .then((res) => {
        let html = new DOMParser().parseFromString(res, "text/html");
        this.querySelector(".size-chart-content").innerHTML =
          html.querySelector("body").innerHTML ||
          `<div class="text-center">Nội dung đang được cập nhật...</div>`;
        this.classList.remove("loading");

        // Parse the size chart data
        this.parseSizeChartData();

        // Initialize the UI
        this.initializeUI();

        // Set the product type
        this.setProductType(productType);

        this.contentLoaded = true;
      })
      .catch((err) => {
        this.querySelector(
          ".size-chart-content"
        ).innerHTML = `<div class="text-center">Nội dung đang được cập nhật...</div>`;
      })
      .finally(() => {
        this.classList.remove("loading");
      });
  }

  parseSizeChartData() {
    const content = this.querySelector(".size-chart-content");
    const headings = content.querySelectorAll("h3");

    headings.forEach((h3) => {
      const productTypeName = h3.textContent.trim();

      // ✅ NEW: Check for H6 orientation indicator
      let orientation = 'horizontal'; // Default
      let nextElement = h3.nextElementSibling;

      // Check if next element is H6
      if (nextElement && nextElement.tagName === 'H6') {
        const h6Text = nextElement.textContent.trim().toLowerCase();
        if (h6Text === 'vertical' || h6Text === 'dọc') {
          orientation = 'vertical';
        } else if (h6Text === 'horizontal' || h6Text === 'ngang') {
          orientation = 'horizontal';
        }
        // Move to next element after H6
        nextElement = nextElement.nextElementSibling;
      }

      // Find the table
      while (nextElement && nextElement.tagName !== 'TABLE' && nextElement.tagName !== 'H3') {
        nextElement = nextElement.nextElementSibling;
      }

      if (nextElement && nextElement.tagName === 'TABLE') {
        const tableData = this.parseTable(nextElement);
        // ✅ NEW: Store orientation with table data
        tableData.orientation = orientation;
        this.sizeChartData[productTypeName] = tableData;
      }
    });
  }

  parseTable(table) {
    const headers = [];
    const rows = [];

    // Get headers
    const headerRow = table.querySelector('thead tr') || table.querySelector('tr');
    if (headerRow) {
      headerRow.querySelectorAll('th, td').forEach(cell => {
        headers.push(cell.textContent.trim());
      });
    }

    // Get data rows
    const tbody = table.querySelector('tbody') || table;
    const dataRows = tbody.querySelectorAll('tr');

    dataRows.forEach((row, index) => {
      // Skip header row if no thead
      if (index === 0 && !table.querySelector('thead')) return;

      const cells = row.querySelectorAll('td, th');
      if (cells.length > 0) {
        const rowData = {};
        cells.forEach((cell, cellIndex) => {
          const header = headers[cellIndex] || `col_${cellIndex}`;
          rowData[header] = cell.textContent.trim();
        });
        rows.push(rowData);
      }
    });

    return { headers, rows };
  }

  initializeUI() {
    // Populate both product type selectors
    const selector = this.querySelector('#product-type-selector');
    const calculatorSelector = this.querySelector('#product-type-selector-calculator');

    const optionsHTML = '<option value="">-- Chọn loại sản phẩm --</option>' +
      Object.keys(this.sizeChartData).map(productType =>
        `<option value="${productType}">${productType}</option>`
      ).join('');

    if (selector) selector.innerHTML = optionsHTML;
    if (calculatorSelector) calculatorSelector.innerHTML = optionsHTML;

    // Tab switching functionality
    const tabButtons = this.querySelectorAll('.tab-button');
    const tabContents = this.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const tabName = button.dataset.tab;

        // Update button states
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Update content visibility
        tabContents.forEach(content => content.classList.remove('active'));
        const targetContent = this.querySelector(`#tab-${tabName}`);
        if (targetContent) {
          targetContent.classList.add('active');
        }
      });
    });

    // Sync both selectors - when one changes, update the other
    const syncSelectors = (sourceSelector, targetSelector) => {
      sourceSelector.addEventListener('change', (e) => {
        const value = e.target.value;
        targetSelector.value = value;
        this.setProductType(value);
      });
    };

    // Tab "Tính size" là tuỳ chọn (settings.product_size_chart_calculator_enabled):
    // khi tắt, toàn bộ markup calculator không được render → mọi truy cập phải guard.
    if (selector && calculatorSelector) {
      // Sync from size chart tab selector to calculator selector
      syncSelectors(selector, calculatorSelector);

      // Sync from calculator selector to size chart tab selector
      syncSelectors(calculatorSelector, selector);
    } else if (selector) {
      selector.addEventListener('change', (e) => {
        this.setProductType(e.target.value);
      });
    }

    const calculateBtn = this.querySelector('#calculate-size-btn');
    if (calculateBtn) {
      calculateBtn.addEventListener('click', () => {
        this.calculateSize();
      });
    }

    const resetBtn = this.querySelector('#reset-measurements-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.resetMeasurements();
      });
    }
  }

  updateCalculatorProductType() {
    // This method is no longer needed since we have a selector
    // Keeping it for backward compatibility
  }

  setProductType(productType) {
    // Only try exact match (case-insensitive)
    let matchedType = null;

    if (productType) {
      // Check if exact match exists in available types (case-insensitive)
      const availableTypes = Object.keys(this.sizeChartData);
      matchedType = availableTypes.find(
        type => type.toLowerCase() === productType.toLowerCase().trim()
      );
    }

    const selector = this.querySelector('#product-type-selector');
    const calculatorSelector = this.querySelector('#product-type-selector-calculator');

    // If we found a match, select it
    if (matchedType) {
      this.currentProductType = matchedType;
      if (selector) selector.value = matchedType;
      // Sync calculator selector
      if (calculatorSelector) {
        calculatorSelector.value = matchedType;
      }

      // Display the size chart table
      this.displaySizeChartTable(matchedType);

      // Generate measurement inputs
      this.generateMeasurementInputs(matchedType);

      // Hide recommendation
      const recommendationInline = this.querySelector('#size-recommendation-inline');
      if (recommendationInline) {
        recommendationInline.classList.add('hidden');
      }
    } else {
      // No match found - check fallback setting
      const fallbackBehavior = this.dataset.fallback || 'empty';

      if (fallbackBehavior === 'first') {
        // Auto-select first available type
        const availableTypes = Object.keys(this.sizeChartData);
        if (availableTypes.length > 0) {
          const firstType = availableTypes[0];
          this.currentProductType = firstType;
          if (selector) selector.value = firstType;
          // Sync calculator selector
          if (calculatorSelector) {
            calculatorSelector.value = firstType;
          }

          // Display the size chart table
          this.displaySizeChartTable(firstType);

          // Generate measurement inputs
          this.generateMeasurementInputs(firstType);

          // Hide recommendation
          const recommendationInline = this.querySelector('#size-recommendation-inline');
          if (recommendationInline) {
            recommendationInline.classList.add('hidden');
          }
        } else {
          this.showDefaultState();
        }
      } else {
        // Show default empty state
        this.currentProductType = null;
        if (selector) selector.value = '';
        this.showDefaultState();
      }
    }
  }

  showDefaultState() {
    // Clear the table
    const tableWrapper = this.querySelector('.size-chart-table-wrapper');
    if (tableWrapper) tableWrapper.innerHTML = `
      <div class="text-neutral-60 py-8">
        <p class="text-base font-medium">Vui lòng chọn loại sản phẩm để xem bảng size</p>
      </div>
    `;

    // Clear the inputs
    const container = this.querySelector('.measurements-inputs');
    if (container) container.innerHTML = `
      <div class="py-4">
        <p class="text-sm">Chọn loại sản phẩm để bắt đầu tính size</p>
      </div>
    `;

    // Hide recommendation
    const recommendation = this.querySelector('#size-recommendation-inline');
    if (recommendation) recommendation.classList.add('hidden');
  }

  displaySizeChartTable(productType) {
    const data = this.sizeChartData[productType];
    if (!data) return;

    const tableWrapper = this.querySelector('.size-chart-table-wrapper');
    if (!tableWrapper) return;

    let tableHTML = `
      <h3 class="text-base font-semibold mb-3">${this.dataset.chartTitle || "Bảng size tham khảo"} (${productType})</h3>
      <table class="w-full border-collapse text-sm">
        <thead>
          <tr class="bg-neutral-10">
            ${data.headers.map(header => `<th class="p-2 text-left">${header}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${data.rows.map(row => `
            <tr class="hover:bg-neutral-5">
              ${data.headers.map(header => `<td class="p-2">${row[header] || ''}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    tableWrapper.innerHTML = tableHTML;
  }

  generateMeasurementInputs(productType) {
    const data = this.sizeChartData[productType];
    if (!data) return;

    const container = this.querySelector('.measurements-inputs');
    if (!container) return;

    // ✅ NEW: Get orientation (default to horizontal)
    const orientation = data.orientation || 'horizontal';

    // Determine which measurements to ask for based on orientation
    let measurementFields = [];

    if (orientation === 'vertical') {
      // ✅ VERTICAL: Only column 1 is input
      measurementFields = this.getVerticalFields(data);
    } else {
      // ✅ HORIZONTAL: Columns 2-N are inputs
      measurementFields = this.getHorizontalFields(data);
    }

    if (measurementFields.length === 0) {
      container.innerHTML = `
        <div class="py-4">
          <p class="text-sm">Chọn loại sản phẩm để bắt đầu tính size</p>
        </div>
      `;
      return;
    }

    let inputsHTML = measurementFields.map(field => `
      <div class="measurement-input-group">
        <label class="block text-sm font-medium mb-1">${field.label}:</label>
        <input 
          type="number" 
          id="input-${field.key}" 
          data-field="${field.key}"
          data-label="${field.label}"
          data-header="${field.header}"
          min="${field.min || 0}"
          max="${field.max || 999}"
          step="0.1"
          placeholder="Ví dụ: ${field.placeholder}" 
          class="w-full p-2 border border-neutral-50 rounded-md"
        />
        <span class="input-error-message text-xs text-error mt-1 hidden"></span>
      </div>
    `).join('');

    container.innerHTML = inputsHTML;

    // Add real-time validation listeners
    this.addInputValidationListeners();
  }

  // ✅ NEW: Get fields for horizontal orientation (existing logic)
  getHorizontalFields(data) {
    const fields = [];

    // Skip column 1 (result), get columns 2-N (inputs)
    data.headers.forEach((header, index) => {
      if (index === 0) return; // Skip SIZE column

      const field = this.createFieldFromHeader(header, data, index);
      if (field) {
        fields.push(field);
      }
    });

    return fields;
  }

  // ✅ NEW: Get fields for vertical orientation
  getVerticalFields(data) {
    const fields = [];

    // Only column 1 is input
    const header = data.headers[0];
    const field = this.createFieldFromHeader(header, data, 0);

    if (field) {
      fields.push(field);
    }

    return fields;
  }

  // ✅ NEW: Create field from header
  createFieldFromHeader(header, data, index) {
    // Calculate min and max from actual data in this column
    const columnValues = [];
    data.rows.forEach(row => {
      const cellValue = row[header];
      if (cellValue) {
        // Extract numbers from range strings like "160-168"
        const match = cellValue.match(/(\d+\.?\d*)-(\d+\.?\d*)/);
        if (match) {
          columnValues.push(parseFloat(match[1])); // min value
          columnValues.push(parseFloat(match[2])); // max value
        } else {
          // Single number
          const num = parseFloat(cellValue);
          if (!isNaN(num)) {
            columnValues.push(num);
          }
        }
      }
    });

    // Only create field if we found numeric data
    if (columnValues.length > 0) {
      const min = Math.min(...columnValues);
      const max = Math.max(...columnValues);

      // Format placeholder as "min-max" range
      const placeholder = `${min}-${max}`;

      return {
        key: `field_${index}`,
        label: header,
        placeholder: placeholder,
        min: min,
        max: max,
        header: header // Store original header for matching
      };
    }

    return null;
  }

  addInputValidationListeners() {
    this.querySelectorAll('.measurement-input-group input').forEach(input => {
      // Validate on input (as user types)
      input.addEventListener('input', (e) => {
        this.validateInput(e.target);
      });

      // Validate on blur (when user leaves the field)
      input.addEventListener('blur', (e) => {
        this.validateInput(e.target);
      });
    });
  }

  validateInput(input) {
    const value = input.value.trim();
    const errorSpan = input.parentElement.querySelector('.input-error-message');

    // Clear previous error state
    input.classList.remove('border-error', 'border-success');
    errorSpan.classList.add('hidden');
    errorSpan.textContent = '';

    // If empty, no validation needed
    if (!value) {
      return true;
    }

    const numValue = parseFloat(value);
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    const label = input.dataset.label;

    // Check if it's a valid number
    if (isNaN(numValue)) {
      input.classList.add('border-error');
      errorSpan.textContent = `Vui lòng nhập số hợp lệ`;
      errorSpan.classList.remove('hidden');
      return false;
    }

    // Check if it's within range
    if (numValue < min || numValue > max) {
      input.classList.add('border-error');
      errorSpan.textContent = `${label} phải từ ${min} đến ${max}`;
      errorSpan.classList.remove('hidden');
      return false;
    }

    // Valid input
    input.classList.add('border-success');
    return true;
  }

  calculateSize() {
    // Check if a product type is selected
    if (!this.currentProductType) {
      this.showError('Vui lòng chọn loại sản phẩm trước khi tính size');
      return;
    }

    const data = this.sizeChartData[this.currentProductType];
    if (!data) return;

    // Validate all inputs first
    let hasErrors = false;
    const inputs = {};
    const fieldHeaders = {}; // Map field keys to their actual headers

    this.querySelectorAll('.measurement-input-group input').forEach(input => {
      const isValid = this.validateInput(input);
      const value = parseFloat(input.value);
      const fieldKey = input.dataset.field;
      const header = input.dataset.header; // Get the actual header name

      if (input.value && !isValid) {
        hasErrors = true;
      } else if (!isNaN(value)) {
        inputs[fieldKey] = value;
        fieldHeaders[fieldKey] = header; // Store the mapping
      }
    });

    // If there are validation errors, show error message
    if (hasErrors) {
      this.showError('Vui lòng sửa các lỗi nhập liệu trước khi tính size');
      return;
    }

    // Check if at least one measurement is provided
    if (Object.keys(inputs).length === 0) {
      this.showError('Vui lòng nhập ít nhất một số đo để tính size');
      return;
    }

    // ✅ NEW: Detect orientation and call appropriate function
    const orientation = data.orientation || 'horizontal';
    let result;

    if (orientation === 'vertical') {
      result = this.findBestSizeVertical(data, inputs, fieldHeaders);
    } else {
      result = this.findBestSizeHorizontal(data, inputs, fieldHeaders);
    }

    // Display result based on type
    if (result.type === 'vertical') {
      if (result.sizes) {
        this.displayRecommendationVertical(result);
      } else {
        this.showError('Không tìm thấy size phù hợp với số đo của bạn.');
      }
    } else {
      // Horizontal - existing logic
      if (result.size) {
        this.displayRecommendation(result.size, result.matchPercentage, result.suggestions);
      } else if (result.suggestions && result.suggestions.length > 0) {
        this.showNoMatchWithSuggestions(result.suggestions, inputs);
      } else {
        this.showError('Không tìm thấy size phù hợp với số đo của bạn. Vui lòng kiểm tra lại hoặc liên hệ với chúng tôi để được tư vấn.');
      }
    }
  }

  findBestSizeHorizontal(data, userInputs, fieldHeaders) {
    let bestMatch = null;
    let bestScore = -1;
    let bestMatchPercentage = 0;
    const allMatches = [];

    data.rows.forEach(row => {
      let score = 0;
      let matchCount = 0;
      let totalFields = 0;
      const matchDetails = {};

      Object.keys(userInputs).forEach(fieldKey => {
        const headerName = fieldHeaders[fieldKey]; // Use dynamic header
        const rangeStr = row[headerName];

        if (rangeStr) {
          totalFields++;
          const inRange = this.isInRange(userInputs[fieldKey], rangeStr);

          if (inRange) {
            score += 1;
            matchCount += 1;
            matchDetails[fieldKey] = 'match';
          } else {
            // Calculate how close the value is to the range
            const closeness = this.calculateCloseness(userInputs[fieldKey], rangeStr);
            matchDetails[fieldKey] = closeness;
          }
        }
      });

      // Calculate match percentage
      const matchPercentage = totalFields > 0 ? matchCount / totalFields : 0;

      if (matchPercentage > 0) {
        allMatches.push({
          size: row['SIZE'] || row['size'] || row[data.headers[0]],
          matchPercentage,
          matchCount,
          totalFields,
          matchDetails
        });
      }

      if (matchPercentage > bestScore) {
        bestScore = matchPercentage;
        bestMatchPercentage = matchPercentage;
        bestMatch = row['SIZE'] || row['size'] || row[data.headers[0]];
      }
    });

    // Sort matches by percentage
    allMatches.sort((a, b) => b.matchPercentage - a.matchPercentage);

    // Return best match if at least 50% of measurements match
    if (bestScore >= 0.5) {
      return {
        type: 'horizontal',
        size: bestMatch,
        matchPercentage: Math.round(bestMatchPercentage * 100),
        suggestions: allMatches.slice(0, 3).filter(m => m.size !== bestMatch)
      };
    }

    // If no good match, return top suggestions
    return {
      type: 'horizontal',
      size: null,
      matchPercentage: 0,
      suggestions: allMatches.slice(0, 3)
    };
  }

  // ✅ NEW: Find best size for vertical orientation
  findBestSizeVertical(data, userInputs, fieldHeaders) {
    const inputHeader = data.headers[0]; // Column 1 is input
    const userValue = userInputs[Object.keys(userInputs)[0]]; // Get the input value

    // Find the row with closest value
    let bestMatch = null;
    let minDiff = Infinity;

    data.rows.forEach(row => {
      const rowValue = parseFloat(row[inputHeader]);

      if (!isNaN(rowValue)) {
        const diff = Math.abs(rowValue - userValue);

        if (diff < minDiff) {
          minDiff = diff;
          bestMatch = row;
        }
      }
    });

    if (bestMatch) {
      // Get all sizes from columns 2-N
      const sizes = {};
      data.headers.forEach((header, index) => {
        if (index === 0) return; // Skip input column
        sizes[header] = bestMatch[header];
      });

      return {
        type: 'vertical',
        sizes: sizes, // Object with all size columns
        matchValue: bestMatch[inputHeader], // Matched value from table
        inputValue: userValue, // User's input value
        difference: minDiff // Difference between input and match
      };
    }

    return {
      type: 'vertical',
      sizes: null
    };
  }

  calculateCloseness(value, rangeStr) {
    if (!rangeStr) return 'no_match';

    const match = rangeStr.match(/(\d+\.?\d*)-(\d+\.?\d*)/);
    if (match) {
      const min = parseFloat(match[1]);
      const max = parseFloat(match[2]);

      if (value < min) {
        return `below_${(min - value).toFixed(2)}`;
      } else if (value > max) {
        return `above_${(value - max).toFixed(2)}`;
      }
      return 'match';
    }

    const singleValue = parseFloat(rangeStr);
    if (!isNaN(singleValue)) {
      if (value < singleValue) return `below_${(singleValue - value).toFixed(2)}`;
      if (value > singleValue) return `above_${(value - singleValue).toFixed(2)}`;
      return 'match';
    }

    return 'no_match';
  }

  isInRange(value, rangeStr) {
    if (!rangeStr) return false;

    // Parse range strings like "160-168", "20.95-21.15", etc.
    const rangeMatch = rangeStr.match(/(\d+\.?\d*)-(\d+\.?\d*)/);
    if (rangeMatch) {
      const min = parseFloat(rangeMatch[1]);
      const max = parseFloat(rangeMatch[2]);
      return value >= min && value <= max;
    }

    // Parse single value strings like "21.9"
    const singleValue = parseFloat(rangeStr);
    if (!isNaN(singleValue)) {
      // Use a small tolerance for floating point comparison
      return Math.abs(value - singleValue) < 0.05;
    }

    return false;
  }

  displayRecommendation(size, matchPercentage, suggestions) {
    const recommendationDiv = this.querySelector('#size-recommendation-inline');
    const recommendationContent = this.querySelector('#recommendation-content-inline');

    // Update recommendation text with premium design
    let recommendationHTML = `
      <p class="font-semibold mb-1.5 text-base">
        Dựa trên số đo của bạn, size khuyến nghị là: <span class="text-h4 text-info font-black">${size}</span>
        ${matchPercentage ? `<span class="text-sm font-normal ml-2">(${matchPercentage}% phù hợp)</span>` : ''}
      </p>
      <p class="text-xs text-neutral-70 leading-relaxed bg-white/60 rounded-lg mt-2">
        <strong>Lưu ý:</strong> Đây chỉ là size tham khảo. Vui lòng kiểm tra lại bảng size và ưu tiên số đo vòng ngực/vòng eo để có lựa chọn chính xác nhất.
      </p>
    `;

    // Add suggestions if available
    if (suggestions && suggestions.length > 0) {
      recommendationHTML += `
        <div class="mt-3 pt-3 border-t border-info/20">
          <p class="text-sm font-semibold text-neutral-70 mb-2">Size khác bạn có thể cân nhắc:</p>
          <div class="flex flex-wrap gap-2">
            ${suggestions.map(s => `
              <span class="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/80 border border-info/20 text-xs font-medium text-info gap-1">
                <span class="font-semibold text-base">${s.size}</span>
                <span class="ml-1.5 text-neutral-60">(${Math.round(s.matchPercentage * 100)}% phù hợp)</span>
              </span>
            `).join('')}
          </div>
        </div>
      `;
    }

    recommendationContent.innerHTML = recommendationHTML;
    recommendationDiv.classList.remove('hidden');
  }

  // ✅ NEW: Display recommendation for vertical orientation
  displayRecommendationVertical(result) {
    const recommendationDiv = this.querySelector('#size-recommendation-inline');
    const recommendationContent = this.querySelector('#recommendation-content-inline');

    const accuracy = result.difference === 0
      ? 'chính xác'
      : `gần nhất (${result.matchValue})`;

    let recommendationHTML = `
      <p class="font-semibold mb-3 text-base">
        Dựa trên số đo <span class="text-info font-black">${result.inputValue}</span>, 
        size ${accuracy} là:
      </p>
      <div class="grid grid-cols-2 gap-3 mb-3">
        ${Object.entries(result.sizes).map(([label, value]) => `
          <div class="bg-white/80 rounded-lg p-3 border border-info/20">
            <div class="text-xs text-neutral-60 mb-1">${label}</div>
            <div class="text-2xl font-black text-info">${value}</div>
          </div>
        `).join('')}
      </div>
      <p class="text-xs text-neutral-70 leading-relaxed bg-white/60 rounded-lg p-2">
        <strong>Lưu ý:</strong> Các size trên tương đương với số đo ${result.matchValue}.
        ${result.difference > 0 ? ` Số đo của bạn chênh lệch ${result.difference.toFixed(1)}.` : ''}
      </p>
    `;

    recommendationContent.innerHTML = recommendationHTML;
    recommendationDiv.classList.remove('hidden');
  }

  showNoMatchWithSuggestions(suggestions, inputs) {
    const recommendationDiv = this.querySelector('#size-recommendation-inline');
    const recommendationContent = this.querySelector('#recommendation-content-inline');

    let suggestionHTML = `
      <p class="font-bold text-warning mb-1.5 text-base">
        Không tìm thấy size hoàn toàn phù hợp
      </p>
      <p class="text-xs text-neutral-70 leading-relaxed bg-white/60 rounded-lg mt-2 mb-3">
        Dựa trên số đo của bạn, các size sau đây có thể phù hợp một phần:
      </p>
      <ul class="text-sm space-y-2 mb-2">
        ${suggestions.map(s => `
          <li class="flex items-center gap-2 bg-white/60 rounded-lg">
            <strong>Size ${s.size}:</strong> (${Math.round(s.matchPercentage * 100)}% phù hợp)
            (${s.matchCount}/${Object.keys(inputs).length} số đo khớp)
          </li>
        `).join('')}
      </ul>
      <p class="text-xs text-neutral-60 italic bg-white/60 rounded-lg mt-3">
        Chúng tôi khuyên bạn nên liên hệ với chúng tôi để được tư vấn size chính xác nhất.
      </p>
    `;

    recommendationContent.innerHTML = suggestionHTML;
    recommendationDiv.classList.remove('hidden');
    // Change border color to warning
    recommendationDiv.classList.remove('border-info/20');
    recommendationDiv.classList.add('border-warning/20');
    // Change icon background
    const iconDiv = recommendationDiv.querySelector('.flex-shrink-0');
    if (iconDiv) {
      iconDiv.className = 'flex-shrink-0 w-12 h-12 bg-gradient-to-br from-warning to-warning/80 rounded-2xl flex items-center justify-center shadow-lg shadow-warning/30';
      iconDiv.innerHTML = ``;
    }
  }

  showError(message) {
    const recommendationDiv = this.querySelector('#size-recommendation-inline');
    const recommendationContent = this.querySelector('#recommendation-content-inline');

    let errorHTML = `
      <p class="font-bold text-error mb-1.5 text-base">Lỗi</p>
      <p class="text-neutral-60">${message}</p>
    `;

    recommendationContent.innerHTML = errorHTML;
    recommendationDiv.classList.remove('hidden');
  }

  resetMeasurements() {
    this.querySelectorAll('.measurement-input-group input').forEach(input => {
      input.value = '';
      input.classList.remove('border-error');
    });
    const recommendation = this.querySelector('#size-recommendation-inline');
    if (recommendation) recommendation.classList.add('hidden');
  }
}

defineElement("size-chart-modal", SizeChartModal);