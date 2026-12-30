const btn = document.querySelector(".menu-btn");
const panel = document.querySelector(".nav-panel");
if (btn && panel) {
  btn.addEventListener("click", () => panel.classList.toggle("open"));
  panel.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => panel.classList.remove("open"));
  });
}
