let Brand = () => {
  const container = document.querySelector(".myslides_3");
  if (!container) return;

  const wrapper = container.querySelector(".swiper-wrapper");
  const slides = wrapper.querySelectorAll(".myslides_3");
  let slidesCount = slides.length;

  // بیشترین slidesPerView در breakpoints
  const maxSlidesPerView = 8;

  // محاسبه loopedSlides محافظه‌کارانه
  const loopedSlides = Math.max(slidesCount, 3) + maxSlidesPerView;

  const myswiper_3 = new Swiper(container, {
    slidesPerView: 3,
    spaceBetween: 32,
    roundLengths: false, // fractional width را حذف می‌کند
    loop: true,
    // loopedSlides: loopedSlides,
    // loopAdditionalSlides: loopedSlides,
    autoplay: { delay: 3000, disableOnInteraction: false },
    navigation: {
      nextEl: ".slides3-next",
      prevEl: ".slides3-prev",
    },
    breakpoints: {
      640: { slidesPerView: 5, spaceBetween: 55 },
      1024: { slidesPerView: 6, spaceBetween: 14 },
    },
    observer: true,
    observeParents: true,
    updateOnWindowResize: true,
  });
};
Brand();
export default Brand;
