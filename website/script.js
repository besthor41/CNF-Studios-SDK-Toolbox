const buttons = [...document.querySelectorAll(".tree button")];
function show(index) {
  buttons.forEach((button, i) => {
    button.setAttribute("aria-pressed", i === index);
    document.getElementById(button.dataset.target).hidden = i !== index;
  });
}

buttons.forEach((button, i) => button.addEventListener("click", () => show(i)));

const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menu.inert = !open;
  menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));

document.addEventListener("click", (event) => {
  if (!event.target.closest("#menu-button") && (!event.target.closest("#menu") || event.target.closest("a"))) {
    setMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});