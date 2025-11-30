let Times = () => {
  let t = 86598;

  let interval = setInterval(() => {
    if (t < 0) {
      clearInterval(interval);
      return;
    }

    let h = Math.floor(t / 3600);
    let m = Math.floor((t % 3600) / 60);
    let s = t % 60;

    h = h.toString().padStart(2, "0");
    m = m.toString().padStart(2, "0");
    s = s.toString().padStart(2, "0");

    document.querySelectorAll(".r").textContent = h;
    document.querySelectorAll(".m").textContent = m;
    document.querySelectorAll(".s").textContent = s;

    t--;
  }, 1000);
};

Times();
export default Times;
