let Articles = () => {
  let swiperInstance;

  function initSwiper() {
    // اگر قبلاً نمونه‌ای ساخته شده بود، حذفش کن
    if (swiperInstance) {
      swiperInstance.destroy(true, true);
      swiperInstance = null;
    }

    // ایجاد Swiper با responsive
    swiperInstance = new Swiper(".mySwiper_5", {
      slidesPerView: 4, // دسکتاپ پیشفرض
      spaceBetween: 8,
      // loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
      },
      // mousewheel: true,
      // keyboard: true,

      // تنظیمات responsive
      breakpoints: {
        0: {
          // موبایل
          slidesPerView: 1,
          spaceBetween: 50,
        },
        640: {
          // تبلت کوچک
          slidesPerView: 2,
        },
        1024: {
          // دسکتاپ
          slidesPerView: 4,
        },
      },
    });

    // دکمه‌ها مطمئن شو همیشه نمایش داده شوند
    document
      .querySelectorAll(".swiper-slides5-next, .swiper-slides5-prev")
      .forEach((btn) => {
        btn.style.display = "";
      });
  }

  // اجرا در بار اول
  initSwiper();

  // اجرا هنگام تغییر اندازه صفحه
  window.addEventListener("resize", () => {
    initSwiper();
  });
};

Articles();
export default Articles;
