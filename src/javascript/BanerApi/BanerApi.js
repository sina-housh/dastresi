let BanerApi = async () => {
  try {
    let deta_slider = await fetch("https://sina-housh.github.io/json/db.json");
    let res = await deta_slider.json();

    let slides = res.slider.map(
      (item) => `
      <div class="swiper-slide rounded-xl z-0">
        <img src="${item.link}" alt="${item.alt}" class="w-full object-cover rounded-xl" />
      </div>
    `
    );

    document.querySelector(".slider_api").innerHTML = slides;
    // sloider baner site
    let Slider = () => {
      var swiper = new Swiper(".mySwiper", {
        spaceBetween: 30,
        centeredSlides: true,
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      });
    };
    Slider();
  } catch (error) {
    console.error(error);
  }
};
export default BanerApi;
