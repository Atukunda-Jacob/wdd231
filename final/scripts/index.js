// ===== Hamburger Menu - FIXED =====
const menuBtn = document.getElementById("menu-button");
const nav = document.getElementById("primary-nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuBtn.textContent = nav.classList.contains("open") ? "✖" : "☰";
  });
}

// ===== Footer =====
const yearEl = document.getElementById("currentyear");
if (yearEl) yearEl.textContent = new Date().getFullYear();
const modEl = document.getElementById("lastModified");
if (modEl) modEl.textContent = document.lastModified;

// ===== Visit Counter - Local Storage =====
let visits = Number(localStorage.getItem("uganda-visits")) || 0;
visits++;
localStorage.setItem("uganda-visits", visits);
const visitEl = document.getElementById("visit-message");
if (visitEl) {
  if (visits === 1) {
    visitEl.textContent = "Welcome! This is your first visit. Karibu Uganda!";
  } else {
    visitEl.textContent = `Welcome back! You have visited this site ${visits} times.`;
  }
}

// ===== Favourites Count - Local Storage =====
const favs = JSON.parse(localStorage.getItem("uganda-favs")) || [];
const favEl = document.getElementById("fav-count");
if (favEl) {
  favEl.textContent = `You have saved ${favs.length} park(s) to favourites.`;
}

// ===== Top Highlights - from data =====
const highlights = [
  { name: "Bwindi Impenetrable Forest", desc: "Home to almost half of the world's mountain gorillas.", img: "images/bwindi.webp", alt: "Gorilla in Bwindi" },
  { name: "Murchison Falls National Park", desc: "The Nile squeezes through a 7m gap and explodes into a waterfall.", img: "images/murchison.webp", alt: "Murchison Falls" },
  { name: "Queen Elizabeth National Park", desc: "Famous for tree-climbing lions and Kazinga Channel boat safaris.", img: "images/queen-elizabeth.webp", alt: "Queen Elizabeth National Park" }
];

const box = document.getElementById("highlights");
if (box) {
  box.innerHTML = highlights.map(p => `
    <article class="card">
      <img src="${p.img}" alt="${p.alt}" loading="lazy" width="400" height="250">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <a href="explore.html">Learn more →</a>
    </article>
  `).join("");
}
