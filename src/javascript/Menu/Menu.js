let Menu = () => {
  let hambergr = document.querySelector(".hambergear");
  let menu = document.querySelector(".menu");
  let closse = document.querySelector(".closse");
  hambergr.addEventListener("click", () => {
    menu.style.right = "0";
    closse.addEventListener("click", () => {
      menu.style.right = "-100%";
    });
  });

  document.querySelectorAll(".ocardemo").forEach((item) => {
    item.addEventListener("click", () => {
      let sub_menu = item.nextElementSibling;
      sub_menu.style.display =
        sub_menu.style.display === "flex" ? "none" : "flex";
    });
  });
  document.querySelectorAll(".drowdon").forEach((bottom) => {
    bottom.addEventListener("click", () => {
      let sub_item = bottom.nextElementSibling;
      sub_item.style.display =
        sub_item.style.display === "flex" ? "none" : "flex";
    });
  });
};
Menu();
export default Menu;
