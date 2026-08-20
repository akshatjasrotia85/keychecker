import "./style.css";

// DOM Elements

const displayKey = document.getElementById("display-key");
const displayCode = document.getElementById("display-code");
const displayKeycode = document.getElementById("display-keycode");
const mainDisplay = document.getElementById("main-display");

// Event Handlers

function handleKeyDown(e) {
  if (e.preventDefault && e.code !== "F12" && e.code !== "F5") {
    e.preventDefault();
  }

  const key = e.key && e.key.trim() !== "" ? e.key : e.code.replace("Key", "");

  displayKey.textContent = key;
  displayCode.textContent = e.code || "—";
  displayKeycode.textContent = e.keyCode !== undefined ? e.keyCode : "—";

  mainDisplay.classList.add("flash");
  setTimeout(() => mainDisplay.classList.remove("flash"), 150);
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("keychecker-theme", theme);
  document
    .querySelectorAll(".theme-btn")
    .forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.theme === theme),
    );
}

function init() {
  setTheme(localStorage.getItem("keychecker-theme") || "mocha");

  document.addEventListener("keydown", handleKeyDown);

  document.getElementById("theme-selector").addEventListener("click", (e) => {
    const btn = e.target.closest(".theme-btn");
    if (btn) setTheme(btn.dataset.theme);
  });

  document.addEventListener("contextmenu", (e) => e.preventDefault());
}

init();
