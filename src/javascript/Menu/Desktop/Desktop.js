let Desktop = async () => {
  try {
    let data = await fetch("https://sina-housh.github.io/json/db.json");
    let res = await data.json();

    let menuHtml = res.menu
      .map((item, index) => {
        // اگر آیتم dropdown نداشت → آیتم ساده
        if (!item.dropdown || item.dropdown.length === 0) {
          // چک برای اولین آیتم (index === 0)
          if (index === 0) {
            return `
              <div class="lg:w-fit lg:h-[54px] lg:py-[16px] flex flex-col lg:relative">
                <a href="${item.link}" class="flex justify-center items-center gap-2.5 cursor-pointer">
                  <span class="Shabnam lg:text-[#FE5F55] lg:text-[14px]">${item.tittel}</span>
                </a>
                <span class="lg:w-[24px] lg:h-[3px] bg-[#FE5F55] lg:absolute bottom-0"></span>
              </div>
            `;
          }

          return `
            <a href="${
              item.link
            }" class="lg:w-fit lg:h-[54px] lg:py-[16px] flex justify-center items-center gap-2.5 cursor-pointer">
              <span class="Shabnam lg:text-[#00000099] lg:text-[14px]">${
                item.tittel
              }</span>
               <img src="${
                 item.images || ""
               }" alt="" class="lg:w-[12px] lg:h-[12px]" />
            </a>
          `;
        }

        // اگر dropdown داشت → آیتم پیچیده
        return `
        <div class="lg:relative group/test1">

          <!-- اصلی -->
          <a href="${
            item.link
          }" class="lg:w-fit lg:h-[54px] lg:py-[16px] flex justify-center items-center gap-2.5 pl-[12px] cursor-pointer z-50">
            <span class="Shabnam lg:text-[#00000099] lg:text-[14px] group-hover/test1:text-[#FE5F55]">
              ${item.tittel}
            </span>
            <svg class="w-[12px] h-[12px] group-hover/test1:fill-[#FE5F55]" fill="#00000099" viewBox="0 0 386.257 386.257">
              <polygon points="0,96.879 193.129,289.379 386.257,96.879" />
            </svg>
          </a>

          <!-- dropdown -->
          <div class="lg:w-[330px] bg-white lg:absolute lg:top-[100%] lg:right-0 lg:hidden group-hover/test1:flex lg:flex-wrap border border-[#e2e8f0]">
            ${item.dropdown
              .map((sub) => {
                if (sub.drface && sub.drface.length > 0) {
                  return `
                    <div class="lg:relative group/test2 lg:hover:bg-[#F5F5F5]">
                      <a href="${
                        sub.link
                      }" class="lg:flex lg:justify-between lg:items-center lg:p-[10px] lg:w-[330px] lg:h-[42px] lg:hover:bg-[#F5F5F5] group-hover/test2:text-[#118ED8] group/test4">
                        <span class="lg:text-[12px] Shabnam text-[#00000099] group-hover/test2:text-[#118ED8]">${
                          sub.name
                        }</span>
                        <svg width="20px" height="20px" class="group-hover/test4:fill-[#118ED8] w-[20px] h-[15px]" viewBox="-19.04 0 75.803 75.803" xmlns="http://www.w3.org/2000/svg" fill="#00000099" stroke="#00000099" stroke-width="0.00075803">
                          <g id="SVGRepo_bgCarrier" stroke-width="0"/>
                          <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>
                          <g id="SVGRepo_iconCarrier"><g id="Group_64" data-name="Group 64" transform="translate(-624.082 -383.588)"><path id="Path_56" data-name="Path 56" d="M660.313,383.588a1.5,1.5,0,0,1,1.06,2.561l-33.556,33.56a2.528,2.528,0,0,0,0,3.564l33.556,33.558a1.5,1.5,0,0,1-2.121,2.121L625.7,425.394a5.527,5.527,0,0,1,0-7.807l33.556-33.559A1.5,1.5,0,0,1,660.313,383.588Z" fill="#00000099"/></g></g>
                        </svg>
                      </a>
                      <div class="lg:w-[330px] bg-white lg:absolute right-[99.5%] top-0 hidden group-hover/test2:flex flex-col ">
                        ${sub.drface
                          .map(
                            (df) => `
                          <a href="${df.linkk}" class="lg:flex lg:items-center lg:p-[10px] lg:w-full lg:h-[42px] lg:hover:bg-[#F5F5F5] group/test3">
                            <span class="lg:text-[12px] Shabnam text-[#00000099] group-hover/test3:text-[#118ED8]">${df.namee}</span>
                          </a>`
                          )
                          .join("")}
                      </div>
                    </div>
                  `;
                }

                return `
                  <a href="${sub.link}" class="lg:flex lg:items-center lg:p-[10px] lg:w-full lg:h-[42px] lg:hover:bg-[#F5F5F5] group/test2">
                    <span class="lg:text-[12px] Shabnam lg:text-[#00000099] group-hover/test2:text-[#118ED8]">${sub.name}</span>
                  </a>
                `;
              })
              .join("")}
          </div>

          <span class="lg:w-full lg:h-[3px] bg-[#FE5F55] lg:absolute bottom-0 lg:hidden group-hover/test1:flex"></span>
        </div>
      `;
      })
      .join("");

    document.querySelector(".nav").innerHTML = menuHtml;
  } catch (error) {
    console.log(error.message);
  }
};
export default Desktop;
