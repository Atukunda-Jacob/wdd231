// ===== MENU =====
const menuBtn = document.getElementById("menu-button");
const nav = document.getElementById("primary-nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuBtn.textContent = nav.classList.contains("open") ? "✖" : "☰";
  });
}

// ===== FOOTER =====
document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

// ===== VISITS =====
let visits = Number(localStorage.getItem("uganda-visits")) || 0;
visits++;
localStorage.setItem("uganda-visits", visits);
const visitEl = document.getElementById("visit-message");
if (visitEl) {
  visitEl.textContent = visits === 1 ? "Welcome! This is your first visit." : `Welcome back! Visit #${visits}`;
}

// ===== FAVOURITES COUNT ON HOME =====
let favs = JSON.parse(localStorage.getItem("uganda-favs")) || [];
const favEl = document.getElementById("fav-home-count");
if (favEl) {
  favEl.textContent = favs.length === 0 ? "You have not saved any park yet. Go to Explore and tap ♡ Save." : `You have saved ${favs.length} park(s).`;
}

// ===== HIGHLIGHTS - QUEEN ELIZABETH FIXED =====
const highlights = [
  {
    name: "Bwindi Impenetrable Forest",
    desc: "Home to almost half of the world's mountain gorillas.",
    img: "images/bwindi.webp"
  },
  {
    name: "Murchison Falls National Park",
    desc: "The most powerful waterfall in the world.",
    img: "images/murchison.webp"
  },
  {
    name: "Queen Elizabeth National Park",
    desc: "Famous for tree-climbing lions, elephants, and Kazinga Channel boat safaris.",
    img: "images/queen-elizabeth.jpg"
  }
];

const highlightsBox = document.getElementById("highlights");
if (highlightsBox) {
  highlightsBox.innerHTML = highlights.map(p => `
    <article class="card">
      <img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="250" onerror="this.onerror=null; this.src='images/murchison.webp';">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
    </article>
  `).join("");
}
