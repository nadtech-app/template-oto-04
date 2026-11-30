if (!customElements.get("hot-spots")) {
  class HotSpots extends HTMLElement {
    constructor() {
      super();
      this.hotSpotModal = null;
    }
    moveHotspot() {
      const items = this.querySelectorAll(".hot-spot-item");
      items.forEach((item) => {
        let isDragging = false;
        let startX, startY, initialX, initialY;

        // Chặn hành vi mặc định của <summary>/<a> (mở details, đi theo link sản phẩm) để kéo được ngay khi giữ chuột
        item.addEventListener("mousedown", (e) => {
          e.preventDefault();
          isDragging = true;
          startX = e.clientX;
          startY = e.clientY;
          initialX = item.offsetLeft;
          initialY = item.offsetTop;
          item.classList.add("dragging");
        });

        document.addEventListener("mousemove", (e) => {
          if (isDragging) {
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            let newX = initialX + dx;
            let newY = initialY + dy;

            // Boundary checks
            const containerRect = this.getBoundingClientRect();
            const itemRect = item.getBoundingClientRect();

            if (newX < 0) newX = 0;
            if (newY < 0) newY = 0;
            if (newX + itemRect.width > containerRect.width)
              newX = containerRect.width - itemRect.width;
            if (newY + itemRect.height > containerRect.height)
              newY = containerRect.height - itemRect.height;

            // Calculate position in percentage
            const percentX = (newX / containerRect.width) * 100;
            const percentY = (newY / containerRect.height) * 100;

            // Ensure percentage values are within 0-100% bounds
            const clampedPercentX = Math.max(0, Math.min(100, percentX));
            const clampedPercentY = Math.max(0, Math.min(100, percentY));

            item.style.left = `${clampedPercentX}%`;
            item.style.top = `${clampedPercentY}%`;
          }
        });

        // Chặn click sinh ra sau khi nhả chuột: không mở details, không đi theo link sản phẩm
        item.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
        }, true);

        document.addEventListener("mouseup", () => {
          if (isDragging) {
            isDragging = false;
            item.classList.remove("dragging");

            // Get current percentage position from style
            const currentLeft = parseFloat(item.style.left);
            const currentTop = parseFloat(item.style.top);

            const positionText = `${currentLeft.toFixed(2)}%,${currentTop.toFixed(2)}%`;
            navigator.clipboard
              .writeText(positionText)
              .then(() => { })
              .catch((err) => {
                console.error("Could not copy text: ", err);
              });
            alert(
              `Đã sao chép vị trí: ${currentLeft.toFixed(2)}%,${currentTop.toFixed(2)}%\n\nDán vào ô tọa độ trong phần thiết lập.`
            );
            // Copy position to clipboard
          }
        });
      });
    }
    connectedCallback() {
      document.addEventListener(
        "DOMContentLoaded",
        this.calcPosition.bind(this)
      );
      document.addEventListener("resize", this.calcPosition.bind(this));
      this.querySelectorAll(".hot-spot-item").forEach((el) => {
        el.addEventListener("click", this.onHotSpotClick.bind(this));
        el.querySelector(".hot-spot-overlay")?.addEventListener(
          "click",
          this.onOverlayClick.bind(this)
        );
        el.querySelector(".hot-spot-close")?.addEventListener(
          "click",
          this.onOverlayClick.bind(this)
        );
      });
      if (this.dataset.designMode) {
        this.moveHotspot();
        this.disableLinksInDesignMode();
      }
      this.hotSpotModal = document.querySelector("#hot-spot-modal");

      this.observer?.observe(this);
    }

    onOverlayClick(e) {
      e.stopPropagation();
      this.querySelectorAll(".hot-spot-item").forEach((el) => {
        el.removeAttribute("open");
      });
      document.body.classList.remove("overflow-hidden");
      this.hotSpotModal.hide();
    }
    toggleHotSpot(event) {
      this.querySelectorAll(".hot-spot-item").forEach((el) => {
        if (el !== event.currentTarget) {
          el.removeAttribute("open");
        }
      });
    }
    onHotSpotClick(event) {
      this.calcPosition();
      this.toggleHotSpot(event);
      let content = event.currentTarget.querySelector(".hot-spot-content");
      if (!content) return;
      if (window.innerWidth < 768) {
        let content = content.innerHTML;
        content.classList.add("dnone");
        this.hotSpotModal.querySelector(".hot-spot-content").innerHTML =
          content;
        this.hotSpotModal.show();
        this.hotSpotModal
          .querySelector("[data-close-spot]")
          .addEventListener("click", this.onOverlayClick.bind(this));
      } else {
        document.body.classList.remove("overflow-hidden");
        content.classList.remove("dnone");
      }
    }

    calcPosition() {
      if (window.matchMedia("(max-width: 767px").matches) return;
      const hotSpotItems = this.querySelectorAll(".hot-spot-item");
      hotSpotItems.forEach((item) => {
        const content = item.querySelector(".hot-spot-content");
        if (!content) return;
        const summaryRect = item.getBoundingClientRect();
        const contentRect = content
          .querySelector(".hot-spot-content__inner")
          .getBoundingClientRect();
        const containerRect = this.getBoundingClientRect();
        // Calculate the maximum allowed position for the content
        const leftSpace = Math.abs(containerRect.left - summaryRect.left);
        const topSpace = Math.abs(containerRect.top - summaryRect.top);
        const x = 25,
          y = 25;
        const rightSpace = containerRect.width - leftSpace;
        // Calculate horizontal position
        const hasSpaceOnLeft = leftSpace > contentRect.width + x;
        const hasSpaceOnRight = rightSpace > contentRect.width + x;
        content.style.left = hasSpaceOnLeft
          ? `-${contentRect.width - x}px`
          : hasSpaceOnRight
            ? `-${x}px`
            : `${-contentRect.width / 2}px`;
        // Ensure content doesn't overflow viewport width
        const viewportWidth = window.innerWidth;
        const contentLeft = summaryRect.left + parseFloat(content.style.left);

        if (contentLeft < 0) {
          // Adjust if overflowing left edge
          content.style.left = `-${summaryRect.left - x}px`;
        } else if (contentLeft + contentRect.width > viewportWidth) {
          // Adjust if overflowing right edge
          content.style.left = `-${contentRect.width - (viewportWidth - summaryRect.left) + x
            }px`;
        }
        // Calculate vertical position
        content.style.top =
          topSpace < contentRect.height
            ? `${y}px`
            : `-${contentRect.height + y / 2}px`;
      });
    }
    onGridClick(e) {
      let item = e.currentTarget;
      item.classList.toggle("active");
    }
    disableLinksInDesignMode() {
      const links = this.querySelectorAll(".hot-spot-item a[href]");
      links.forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
        });
      });
    }
  }
  defineElement("hot-spots", HotSpots);
  if (!customElements.get("product-bundle")) {
    class ProductBundle extends HTMLElement {
      constructor() {
        super();
        this.addButton = this.querySelector(".add-products-bundle");
      }
      connectedCallback() {
        this.hotspotEvent();
        if (!this.checkProductsAvailable().length) this.addButton.setAttribute("disabled", "");
        this.addButton.addEventListener("click", this.addAllProducts.bind(this));
      }

      hotspotEvent() {
        // Khi hover vào .product-bundle-card, sẽ mở hotspot tương ứng và thêm class active
        const bundleCards = this.querySelectorAll(".product-bundle-card");
        const hotSpots = this.querySelectorAll(".hot-spot-item");
        if (this.dataset.designMode) return;
        bundleCards.forEach((card) => {
          // Lấy data-hotspot-id từ card để xác định hotspot tương ứng
          const hotspotId = card.getAttribute("data-hotspot-id");
          // Tìm hotspot có data-hotspot-id trùng
          let relatedHotspot = null;
          if (hotspotId) {
            relatedHotspot = Array.from(hotSpots).find(
              (hs) => hs.getAttribute("data-hotspot-id") === hotspotId
            );
          }

          card.addEventListener("mouseenter", () => {
            if (relatedHotspot) {
              relatedHotspot.setAttribute("open", "");
              relatedHotspot.classList.add("active");
              card.classList.add("active");
            }
          });

          card.addEventListener("mouseleave", () => {
            if (relatedHotspot) {
              relatedHotspot.removeAttribute("open");
              relatedHotspot.classList.remove("active");
              card.classList.remove("active");
            }
          });
        });

        // Khi hover vào hotspot, toggle class active cho cả hotspot và card tương ứng
        hotSpots.forEach((hotspot) => {
          const hotspotId = hotspot.getAttribute("data-hotspot-id");
          const relatedCard = Array.from(bundleCards).find((card) => {
            const cardHotspotId = card.getAttribute("data-hotspot-id");
            return cardHotspotId === hotspotId;
          });

          hotspot.addEventListener("mouseenter", function () {
            hotspot.setAttribute("open", "");
            hotspot.classList.add("active");
            if (relatedCard) relatedCard.classList.add("active");
          });

          hotspot.addEventListener("mouseleave", function () {
            hotspot.removeAttribute("open");
            hotspot.classList.remove("active");
            if (relatedCard) relatedCard.classList.remove("active");
          });
        });
      }
      checkProductsAvailable() {
        // Lấy tất cả các phần tử card-product có thuộc tính data-available trong bundle hiện tại
        const availableCards = Array.from(
          this.querySelectorAll("card-product[data-available]")
        );
        // Nếu có ít nhất một card-product có data-available
        if (availableCards.length > 0) {
          // Lấy danh sách id của các phần tử product-selected trong các card-product này
          const ids = availableCards
            .map((card) => {
              const select = card.querySelector(".product-selected");
              return select ? select.value : null;
            })
            .filter((id) => id !== null);
          return ids;
        }
        return [];
      }
      addAllProducts() {
        let ids = this.checkProductsAvailable();
        if (!ids.length) return;

        // Group IDs to handle multiple quantities of the same variant
        const idCounts = ids.reduce((acc, id) => {
          acc[id] = (acc[id] || 0) + 1;
          return acc;
        }, {});

        const { addToCartAction, productAddEvent } = window.themeConfigs;
        // Thêm tất cả sản phẩm trong ids vào giỏ hàng bằng Promise.all
        // Mỗi id sẽ được gộp theo số lượng để tránh thêm trùng lặp không đáng có và đảm bảo đúng số lượng
        const requests = Object.entries(idCounts).map(([id, quantity]) => {
          const formData = new URLSearchParams();
          formData.append("variantId", id);
          formData.append("quantity", quantity);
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
              action: this.checkout ? "buynow" : addToCartAction,
            });
          })
          .catch((err) => {
            publish(window.themeConfigs.error, {
              error: err,
            });
          });
      }
    }
    defineElement("product-bundle", ProductBundle);
  }
}