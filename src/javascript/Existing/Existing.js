let Existing = async () => {
  try {
    let data_slider3 = await fetch("https://sina-housh.github.io/json/db.json");
    let res = await data_slider3.json();

    let slider_3_HTMl = res.slider_3.map((item) => {
      if (
        item.rating.del === "" &&
        item.rating.price === "" &&
        item.rating.toman === ""
      ) {
        return `<a
              href=${item.link}
              class="swiper-slide w-[23%] lg:select-none rounded-2xl bg-white p-[15px]"
            >
              <div class="w-full h-[65%]">
                <img
                  src=${item.img}
                  alt=${item.alt}
                  class="rounded-2xl w-full h-full"
                />
              </div>
              <div class="w-full h-[15%] ">
                <span
                  class="w-full h-[50%] Shabnam text-[12px] text-[#A3A3A3] hidden lg:flex justify-center items-center"
                >
                  ${item.firstTittel}
                </span>
                <span
                  class="w-full h-[50%] Shabnam text-[14px] text-[#000000de] flex justify-center items-center line-clamp-1"
                >
                  ${item.tittel}
                </span>
              </div>
              <div class="${item.classes}  lg:h-[61px] text-red-500 bg-red-200/30 h-[70px]">
                <span class="w-full h-full flex justify-center items-center absolute "> ${item.non}  </span>
                <div class=""w-full  mt-[10px] flex lg:justify-end justify-center items-center gap-[5px]  bg-red-500">
                  <span
                  class=":w-full h-[21px] Shabnam text-[14px] text-[#A3A3A3] flex lg:justify-end lg:items-end line-through justify-center mt-[10px] lg:mt-0 "
                >
                  ${item.rating.del}
                  
                </span>               
                </div>
                <div
                  class="w-full  mt-[10px] flex lg:justify-end justify-center items-center gap-[5px] h-[20%]"
                >
                
                  <span
                    class="Shabnam text-[20px] text-[#0a5abd] flex justify-center litems-center line-clamp-1"
                  >
                    ${item.rating.price}
                    
                  </span>
                  <span
                    class="Shabnam text-[12px] text-[#00000099] flex justify-center items-center line-clamp-1"
                  >
                    ${item.rating.toman}
                  </span>
                </div>
                
              </div>
            </a>`;
      }
      return `<a
              href=${item.link}
              class="swiper-slide w-[23%] lg:select-none rounded-2xl bg-white p-[15px]"
            >
              <div class="w-full h-[65%]">
                <img
                  src=${item.img}
                  alt=${item.alt}
                  class="rounded-2xl w-full h-full"
                />
              </div>
              <div class="w-full h-[15%] ">
                <span
                  class="w-full h-[50%] Shabnam text-[12px] text-[#A3A3A3] hidden lg:flex justify-center items-center"
                >
                  ${item.firstTittel}
                </span>
                <span
                  class="w-full h-[50%] Shabnam text-[14px] text-[#000000de] flex justify-center items-center line-clamp-1"
                >
                  ${item.tittel}
                </span>
              </div>
              <div class="">
                <span class="w-full h-full flex justify-center items-center absolute "> ${item.non}  </span>
                <div class=""w-full  mt-[10px] flex lg:justify-end justify-center items-center gap-[5px]  bg-red-500">
                  <span
                  class=":w-full h-[21px] Shabnam text-[14px] text-[#A3A3A3] flex lg:justify-end lg:items-end line-through justify-center mt-[10px] lg:mt-0 "
                >
                  ${item.rating.del}
                  
                </span>               
                </div>
                <div
                  class="w-full  mt-[10px] flex lg:justify-end justify-center items-center gap-[5px] h-[20%]"
                >
                
                  <span
                    class="Shabnam text-[20px] text-[#0a5abd] flex justify-center litems-center line-clamp-1"
                  >
                    ${item.rating.price}
                    
                  </span>
                  <span
                    class="Shabnam text-[12px] text-[#00000099] flex justify-center items-center line-clamp-1"
                  >
                    ${item.rating.toman}
                  </span>
                </div>
                
              </div>
            </a>`;
    });
    document.querySelector(".container").innerHTML = slider_3_HTMl.join("");
  } catch (error) {
    console.error(error);
  }
};
export default Existing;
