class CouponItem extends HTMLElement {
	constructor() {
		super()

		// Always attach click event listener first, so modal can open regardless of date
		this.querySelector('[data-portal]').addEventListener('click', this.openQuickView.bind(this))

		this.couponCard = this.querySelector(".js-coupon-expiry")
		this.expiredDate = this.querySelector("[data-expired-date]")

		// Only check expiry if date exists
		if (this.expiredDate) {
			const dateValue = this.expiredDate.dataset.expiredDate

			// Skip expiry check if no date provided (coupon without expiry is always usable)
			if (!dateValue || dateValue.trim() === '' || dateValue.trim() === '-' || dateValue.trim().startsWith('-')) {
				return
			}

			let isExpired = this.checkExpired(dateValue)
			let oneDay = 86400000
			if (!isExpired && this.duration <= oneDay) {
				let time = this.duration > 3600000 ? `${Math.floor(this.duration / 3600000)} giờ` : `${Math.round(this.duration / 60000)} phút`;
				this.querySelector('.coupon-expiry').innerHTML = `<span class="text-error">Hết hạn sau ${time}</span>`
			}
			if (isExpired) {
				// Add expired class to card for dark theme
				if (this.couponCard) {
					this.couponCard.classList.add('expired')
				}
				let copyBtn = this.querySelector('.copy-button')
				if (copyBtn) {
					copyBtn.classList.add('coupon-expired')
					copyBtn.setAttribute('disabled', true)
					const textSpan = copyBtn.querySelector('span');
					const expiredText = window.themeConfigs.couponExpiredText || 'Hết hạn';
					if (textSpan) {
						textSpan.textContent = expiredText;
					} else {
						copyBtn.textContent = expiredText;
					}
				}
			}
		}
	}
	checkExpired(date) {
		let time = convertTime(date)
		let current = new Date().getTime()
		if (time > current) {
			this.duration = time - current;
			return false;
		} else {
			return true
		}

		return false
	}
	openQuickView(e) {
		if (e.target.tagName.toLowerCase() == 'copy-button') return

		// Check if coupon has date or additional info
		// const hasDate = this.expiredDate && this.expiredDate.dataset.expiredDate &&
		// 	this.expiredDate.dataset.expiredDate.trim() !== '' &&
		// 	this.expiredDate.dataset.expiredDate.trim() !== '-' &&
		// 	!this.expiredDate.dataset.expiredDate.trim().startsWith('-');

		// const rulesElement = this.querySelector('.coupon-item__rules');
		// const hasInfo = rulesElement && rulesElement.textContent.trim() !== '';

		// Don't open modal if there's neither date nor info
		// if (!hasDate && !hasInfo) {
		// 	return;
		// }

		let quickview = document.querySelector(e.currentTarget.dataset.portal)
		if (quickview) {
			quickview.show(this)
		}

	}
}

defineElement("coupon-item", CouponItem);
subscribe(window.themeConfigs.firstInteraction, () => {
	class CouponDrawer extends PortalComponent {
		constructor() {
			super()
		}
		show(opener) {
			if (!this.querySelector('.coupon-item')) {
				this.getCoupons()
			}
			super.show(opener)
		}
		getCoupons() {
			fetch('/?view=coupons')
				.then(response => response.text())
				.then(res => {
					let html = new DOMParser().parseFromString(res, "text/html");
					this.querySelector('.coupon-list').innerHTML = html.querySelector('.coupon-list').innerHTML

				})
		}
	}

	defineElement("coupon-drawer", CouponDrawer)

	class CouponModal extends PortalComponent {
		constructor() {
			super()
		}
		renderCoupon(coupon) {
			if (coupon) {
				// Extract data from coupon card
				let badge = coupon.querySelector('.coupon-badge') ? coupon.querySelector('.coupon-badge').textContent.trim() : '';
				let title = coupon.querySelector('.coupon-title') ? coupon.querySelector('.coupon-title').textContent.trim() : '';
				let subtitle = coupon.querySelector('.coupon-ticket__desc') ? coupon.querySelector('.coupon-ticket__desc').textContent.trim() : '';
				let description = coupon.querySelector('.coupon-item__rules') ? coupon.querySelector('.coupon-item__rules').innerHTML : '';
				let code = coupon.querySelector('input') ? coupon.querySelector('input').value : '';
				let copy = coupon.querySelector('copy-button');

				// Populate modal badge
				const modalBadge = this.querySelector('.coupon-modal-badge');
				if (modalBadge && badge) {
					modalBadge.textContent = badge;
					modalBadge.style.display = 'inline-block';
				} else if (modalBadge) {
					modalBadge.style.display = 'none';
				}

				// Populate modal title (code)
				const modalTitle = this.querySelector('.coupon-modal-title');
				if (modalTitle) {
					modalTitle.textContent = title || code;
				}

				// Populate modal subtitle (description)
				const modalSubtitle = this.querySelector('.coupon-modal-subtitle');
				if (modalSubtitle) {
					modalSubtitle.textContent = subtitle;
				}

				// Populate code display
				const codeText = this.querySelector('.coupon-code-text');
				if (codeText) {
					codeText.textContent = code;
				}

				// Populate description/rules — mỗi dòng điều kiện thành một gạch đầu dòng
				const descElement = this.querySelector('.coupon-desc');
				const descTitle = this.querySelector('.coupon-desc-title');
				if (descElement) {
					const lines = description
						.split(/<br\s*\/?>/i)
						.map(line => line.trim())
						.filter(Boolean);
					descElement.innerHTML = lines.length
						? `<ul>${lines.map(line => `<li>${line}</li>`).join('')}</ul>`
						: '';
					// Ẩn cả tiêu đề khi mã không có điều kiện nào
					if (descTitle) descTitle.style.display = lines.length ? '' : 'none';
				}

				// Hạn sử dụng — lấy từ data-expired-date ("dd/mm/yyyy-hh:mm:ss"), ẩn nếu mã không có hạn
				const expiryElement = this.querySelector('.coupon-modal-expiry');
				if (expiryElement) {
					const rawDate = coupon.querySelector('[data-expired-date]')?.dataset.expiredDate || '';
					const [datePart, timePart] = rawDate.split('-');
					if (datePart) {
						expiryElement.textContent = `HSD: ${datePart}${timePart ? ' ' + timePart : ''}`;
						expiryElement.style.display = '';
					} else {
						expiryElement.textContent = '';
						expiryElement.style.display = 'none';
					}
				}

				// Set copy button value
				if (copy && this.querySelector('copy-button input')) {
					this.querySelector('copy-button input').value = copy.querySelector('input').value;
				}

				// Sync expired state to modal copy button
				const modalCopyBtn = this.querySelector('copy-button .copy-button');
				const sourceCopyBtn = coupon.querySelector('.copy-button');
				if (modalCopyBtn && sourceCopyBtn) {
					if (sourceCopyBtn.hasAttribute('disabled')) {
						modalCopyBtn.setAttribute('disabled', true);
						modalCopyBtn.classList.add('coupon-expired');
						const textSpan = modalCopyBtn.querySelector('span');
						const expiredText = window.themeConfigs.couponExpiredText || 'Hết hạn';
						if (textSpan) textSpan.textContent = expiredText;
						else modalCopyBtn.textContent = expiredText;
					} else {
						modalCopyBtn.removeAttribute('disabled');
						modalCopyBtn.classList.remove('coupon-expired');
						const textSpan = modalCopyBtn.querySelector('span');
						if (textSpan) textSpan.textContent = 'Sao chép mã';
						else modalCopyBtn.textContent = 'Sao chép mã';
					}
				}
			}
		}
		show(opener) {
			this.renderCoupon(opener)
			super.show(opener)
		}

	}

	defineElement("coupon-modal", CouponModal)
})