let Off = async () => {
  try {
    let data = await fetch("https://sina-housh.github.io/json/db.json");
    let res = await data.json();

    let offer = res.offer;

    // grid card 1+2
    let card1 = createCard(offer[0]);
    let card2 = createCard(offer[1]);

    // grid card 3
    let innerGrid = `
      <div class="lg:w-[100%] lg:h-[549px] grid gap-[20px] content-between justify-self-center card_3">
        ${createSmallCard(offer[2])}
        ${createSmallCard(offer[3])}
        ${createSmallCard(offer[4])}
      </div>
    `;

    // end
    document.querySelector(".oferr_a").innerHTML = card1 + card2 + innerGrid;
  } catch (err) {
    console.log(err);
  }
};
function createCard(item) {
  return `
    <a href=${item.link}
      class="lg:w-[85%] flex lg:flex-col w-[348px] h-[197px] lg:h-[549px] rounded-xl bg-white lg:p-[24px] border-l border-b border-gray-300 justify-self-center">

      <div class="lg:w-full lg:h-[50%] w-[151px] h-full">
        <img src="${item.image}" class="w-full h-full rounded-xl object-contain" />
      </div>

      <div class="lg:w-full lg:h-[50%] flex flex-col gap-2 lg:gap-0 lg:justify-between w-[calc(348px-151px)] h-full lg:p-0 p-[12px]">
        
        <div class="w-full lg:h-[60%] h-[50%]">
          <span class="Shabnam lg:text-[16px] lg:text-black text-[14px]">${item.tittel}</span>
        </div>

        <div class="w-full h-[40%] flex flex-col justify-between">
          <div class="w-full h-[45%] flex lg:justify-between gap-[12px] lg:gap-0 lg:items-center">
            <span class="Shabnam line-through text-[#00000061] text-[16px]">${item.rating.rate}</span>
            <span class="Shabnam text-[#FE5F55] text-[14px]"> ${item.rating.del}  تومان تخفیف</span>
          </div>
          <div class="w-full h-[80%] flex justify-end gap-[2.5px] items-center">
            <span class="Shabnam text-[#0A5ABD] text-[20px]">${item.price}</span>
            <span class="Shabnam text-[#00000099] text-[12px]">تومان</span>
          </div>
        </div>

      </div>

    </a>
  `;
}
function createSmallCard(item) {
  return `
    <a href=${item.link}
      class="lg:w-[100%] w-fit lg:h-[161px] h-[197px] flex rounded-xl bg-white border-l border-b border-gray-300">

      <div class="lg:w-[40%] lg:h-full w-[151px] h-full">
        <img src="${item.image}" class="w-full h-full rounded-xl object-contain" />
      </div>

      <div class="lg:w-[60%] lg:p-[14px] w-[calc(348px-151px)] h-full p-[12px]">
        
        <div class="w-full h-[50%]">
          <span class="Shabnam text-[14px] text-black line-clamp-3">${item.tittel}</span>
        </div>

        <div class="lg:w-full lg:h-[50%] h-[50%]  flex flex-col justify-between">
          <div class="w-full h-[45%] flex gap-[12px] lg:justify-between lg:items-center">
            <span class="Shabnam line-through text-[#00000061] text-[16px]">${item.rating.rate}</span>
            <span class="Shabnam text-[#FE5F55] text-[14px]">${item.rating.del} تومان تخفیف</span>
          </div>
          <div class="flex justify-end items-center gap-[2.5px]">
            <span class="Shabnam text-[#0A5ABD] text-[20px]">${item.price}</span>
            <span class="Shabnam text-[#00000099] text-[12px]">تومان</span>
          </div>
        </div>

      </div>

    </a>
  `;
}
export default Off;
