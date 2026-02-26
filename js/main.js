const swiper = new Swiper('.swiper-banner', {
	// If we need pagination
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},

	// Navigation arrows
	navigation: {
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},
})

var myReviews = new Swiper('.swipper-reviews', {
	slidesPerView: 3,
	spaceBetween: 30,
	loop: true,
	pagination: {
		clickable: true,
	},
})

document.getElementById('toggle-price').addEventListener('change', function () {
	let prices = document.querySelectorAll('.new-price')
	if (this.checked) {
		prices.forEach(price => (price.textContent = '$699.00')) // Новая цена, если включен
	} else {
		prices.forEach(price => (price.textContent = '$759.00')) // Возвращаем стандартную
	}
})
