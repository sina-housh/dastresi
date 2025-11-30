let Portlet = async () => {
  try {
    let data_slider = await fetch("https://sina-housh.github.io/json/db.json");
    let res = await data_slider.json();

    let slider_2_html = res.slider_2.map((item) => {
      return `<a href=${item.link}
              class="swiper-slide  lg:!w-[197px] flex leading-[370px] lg:select-none"
            >
              <img
                src=${item.image}
                alt=${item.alt}
                class="lg:w-full lg:h-full lg:object-contain"
              />
            </a>`;
    });
    document.querySelector(".slider_2").innerHTML = slider_2_html.join("");
    let slider_1 = () => {
      let swiperInstance; // برای نگه داشتن نمونه Swiper

      function initSwiper() {
        // اگه عرض صفحه بزرگ‌تر از 640px بود → Swiper فعال بشه
        if (window.innerWidth > 640) {
          if (!swiperInstance) {
            swiperInstance = new Swiper(".slides_1", {
              slidesPerView: 6,
              spaceBetween: 10,
              loop: true,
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
              mousewheel: true,
              keyboard: true,
            });
          }
        } else {
          // اگه عرض کمتر از 640px بود → Swiper غیرفعال و گرید دو‌تایی
          if (swiperInstance) {
            swiperInstance.destroy(true, true); // حذف کامل Swiper
            swiperInstance = null;
          }

          // به جای سوییپر، ظاهر گریدی بدیم
          const wrapper = document.querySelector(".slides_1 .swiper-wrapper");
          wrapper.style.display = "grid";
          wrapper.style.gridTemplateColumns = "repeat(2, 1fr)";
          wrapper.style.gap = "12px";

          // دکمه‌ها رو پنهان کنیم چون دیگه نیازی نیست
          document
            .querySelectorAll(".swiper-button-next, .swiper-button-prev")
            .forEach((btn) => {
              btn.style.display = "none";
            });
        }
      }

      // اجرا در بار اول
      initSwiper();

      // اجرا در زمان تغییر اندازه صفحه (ریسپانسیو زنده)
      window.addEventListener("resize", () => {
        // قبل از بازسازی، نمایش اولیه flex رو برگردونیم برای دسکتاپ
        const wrapper = document.querySelector(".slides_1 .swiper-wrapper");
        if (window.innerWidth > 640) {
          wrapper.style.display = "";
          wrapper.style.gridTemplateColumns = "";
          wrapper.style.gap = "";
          document
            .querySelectorAll(".swiper-button-next, .swiper-button-prev")
            .forEach((btn) => {
              btn.style.display = "";
            });
        }
        initSwiper();
      });
    };
    slider_1();
  } catch (error) {
    console.error(error);
  }
};
export default Portlet;
