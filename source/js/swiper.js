'use strict'

let gallerySlider = function () {
  const swiperGallery = new Swiper(".swiper-gallery", {
    speed: 1000,
    slidesPerView: "auto",
    spaceBetween: 15,
    effect: "slide",
    loop: true,
    grabCursor: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 15,
      },
      1440: {
        slidesPerView: 3,
        spaceBetween: 15,
      },
    },
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    on: {
      init() {
        this.el.addEventListener("mouseenter", () => {
          this.autoplay.stop();
        });

        this.el.addEventListener("mouseleave", () => {
          this.autoplay.start();
        });
      }
    },
  });
};

gallerySlider();

let swiperPromo = function () {
  const swiperGallery = new Swiper(".swiper-promo", {
    speed: 2000,
    slidesPerView: "auto",
    effect: "slide",
    loop: true,
    spaceBetween: 5,
    centeredSlides: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      768: {
        slidesPerView: 1,
        spaceBetween: 0,
      }
    },
  });
};

swiperPromo();
