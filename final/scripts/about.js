const menuBtn = document.getElementById("menu-button");
const nav = document.getElementById("primary-nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuBtn.textContent = nav.classList.contains("open") ? "✖" : "☰";
  });
}
document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;
let visits = Number(localStorage.getItem("uganda-visits")) || 0;
visits++;
localStorage.setItem("uganda-visits", visits);
const el = document.getElementById("visit-message");
if (el) el.textContent = `You have visited this site ${visits} times. Thank you for visiting Uganda!`;
