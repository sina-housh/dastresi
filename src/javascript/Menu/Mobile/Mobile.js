let Mobile = async () => {
  try {
    let data_ = await fetch("https://sina-housh.github.io/json/db.json");
    let res = await data_.json();

    let menuItems = res.menu.filter((item) => item.tittel !== "خانه");

    let mobileHtml = menuItems
      .map((item) => {
        let hasDropdown = item.dropdown && item.dropdown.length > 0;

        let html = `<div class="w-full h-fit p-[16px] flex justify-between items-center ocardemo relative cursor-pointer">
                    <span class="text-[16px] text-black Shabnam">${
                      item.tittel
                    }</span>
                    ${
                      hasDropdown
                        ? `<svg class="arrow transition-transform duration-300" width="22" height="22" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5" stroke="#000" stroke-width="2" fill="none"/></svg>`
                        : ""
                    }
                  </div>`;

        if (hasDropdown) {
          html += `<div class="w-full p-5 bg-blue-100/25 sub_menu hidden flex-col">`;
          item.dropdown.forEach((sub, subIndex) => {
            let hasDrface = sub.drface && sub.drface.length > 0;
            html += `<div class="flex flex-col cursor-pointer sub_item_parent">
                     <a href="${
                       sub.link
                     }" class="flex items-center w-full mt-3.5 justify-between">
                       <span class="lg:text-[12px] Shabnam lg:text-[#00000099]/50">${
                         sub.name
                       }</span>
                       ${
                         hasDrface
                           ? `<svg class="arrow transition-transform duration-300" width="22" height="22" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5" stroke="#000" stroke-width="2" fill="none"/></svg>`
                           : ""
                       }
                     </a>`;

            if (hasDrface) {
              html += `<div class="w-full p-5 mt-3.5 sub_item hidden flex-col border-r-2 border-red-500">`;
              sub.drface.forEach((df) => {
                html += `<a href="${df.linkk}" class="flex items-center mt-3.5 w-full">
                         <span class="text-[12px] Shabnam text-[#00000099]">${df.namee}</span>
                       </a>`;
              });
              html += `</div>`; // close sub_item
            }

            html += `</div>`; // close sub dropdown item
          });
          html += `</div>`; // close sub_menu
        }

        return html;
      })
      .join("");

    const container = document.querySelector(".hambergaure");
    container.innerHTML = mobileHtml;

    // باز/بسته کردن sub_menu اصلی و چرخش فلش
    container.querySelectorAll(".ocardemo").forEach((itemDiv, index) => {
      itemDiv.addEventListener("click", () => {
        const subMenu = container.querySelectorAll(".sub_menu")[index];
        const arrow = itemDiv.querySelector(".arrow");
        if (subMenu) subMenu.classList.toggle("hidden");
        if (arrow) arrow.classList.toggle("rotate-180");
      });
    });

    // باز/بسته کردن هر sub_item داخلی و چرخش فلش
    container.querySelectorAll(".sub_item_parent > a").forEach((subDiv) => {
      subDiv.addEventListener("click", (e) => {
        e.stopPropagation();
        const subItem = subDiv.nextElementSibling;
        const arrow = subDiv.querySelector(".arrow");
        if (subItem) subItem.classList.toggle("hidden");
        if (arrow) arrow.classList.toggle("rotate-180");
      });
    });
  } catch (error) {
    console.error("Error loading menu:", error);
  }
};
export default Mobile;
