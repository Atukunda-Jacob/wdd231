// ===== MENU - matches YOUR explore.html =====
const menuBtn = document.getElementById("menu");
const nav = document.querySelector("header nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuBtn.textContent = nav.classList.contains("open") ? "✖" : "☰";
  });
}

// ===== FOOTER =====
const yearEl = document.getElementById("currentyear");
if (yearEl) yearEl.textContent = new Date().getFullYear();
const modEl = document.getElementById("lastModified");
if (modEl) modEl.textContent = document.lastModified;

// ===== PARKS - QUEEN ELIZABETH FIXED =====
const parks = [
  {
    name: "Bwindi Impenetrable Forest",
    category: "gorilla",
    desc: "Home to almost half of the world's mountain gorillas. Trekking is a once-in-a-lifetime experience.",
    img: "images/bwindi.webp",
    alt: "Gorilla in Bwindi",
    best: "Gorilla Trekking",
    location: "Southwestern Uganda",
    fee: "$700 permit"
  },
  {
    name: "Murchison Falls National Park",
    category: "waterfall",
    desc: "The Nile squeezes through a 7m gap and explodes into the most powerful waterfall in the world.",
    img: "images/murchison.webp",
    alt: "Murchison Falls",
    best: "Waterfalls & Boat Safari",
    location: "Northwestern Uganda",
    fee: "$40 entry"
  },
  {
    name: "Queen Elizabeth National Park",
    category: "lion",
    desc: "Famous for tree-climbing lions, elephants, and Kazinga Channel boat safaris.",
    img: "images/queen-elizabeth.jpg",
    alt: "Queen Elizabeth National Park",
    best: "Tree-Climbing Lions",
    location: "Western Uganda",
    fee: "$40 entry"
  }
];

let favs = JSON.parse(localStorage.getItem("uganda-favs")) || [];
const container = document.getElementById("parks-container");
const favCount = document.getElementById("fav-count");
const filter = document.getElementById("filter");
const visitMsg = document.getElementById("visit-message");

if (visitMsg) {
  let v = Number(localStorage.getItem("uganda-visits")) || 0;
  v++;
  localStorage.setItem("uganda-visits", v);
  visitMsg.textContent = v === 1 ? "Welcome! This is your first visit." : `Welcome back! Visit #${v}`;
}

function updateFavCount() {
  if (favCount) favCount.textContent = favs.length;
}

const dialog = document.getElementById("park-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogImg = document.getElementById("dialog-img");
const dialogDesc = document.getElementById("dialog-desc");
const dialogBest = document.getElementById("dialog-best");
const dialogLocation = document.getElementById("dialog-location");
const dialogFee = document.getElementById("dialog-fee");
const dialogFav = document.getElementById("dialog-fav");
const closeBtn = document.getElementById("close-dialog");
let currentPark = null;

function openDialog(park) {
  currentPark = park;
  if (dialogTitle) dialogTitle.textContent = park.name;
  if (dialogImg) { dialogImg.src = park.img; dialogImg.alt = park.alt; dialogImg.onerror = function(){ this.onerror=null; this.src='images/murchison.webp'; }; }
  if (dialogDesc) dialogDesc.textContent = park.desc;
  if (dialogBest) dialogBest.textContent = park.best;
  if (dialogLocation) dialogLocation.textContent = park.location;
  if (dialogFee) dialogFee.textContent = park.fee;
  if (dialogFav) dialogFav.textContent = favs.includes(park.name) ? "❤️ Saved" : "♡ Save as Favourite";
  if (dialog) dialog.showModal();
}

if (closeBtn) closeBtn.addEventListener("click", () => { if (dialog) dialog.close(); });
if (dialogFav) dialogFav.addEventListener("click", () => {
  if (!currentPark) return;
  if (favs.includes(currentPark.name)) favs = favs.filter(f => f !== currentPark.name);
  else favs.push(currentPark.name);
  localStorage.setItem("uganda-favs", JSON.stringify(favs));
  updateFavCount();
  dialogFav.textContent = favs.includes(currentPark.name) ? "❤️ Saved" : "♡ Save as Favourite";
  render(filter ? filter.value : "all");
});

function render(filterValue) {
  if (!container) return;
  const shown = filterValue === "all" ? parks : parks.filter(p => p.category === filterValue);
  container.innerHTML = shown.map(p => `
    <article class="card">
      <img src="${p.img}" alt="${p.alt}" loading="lazy" width="400" height="250" onerror="this.onerror=null; this.src='images/murchison.webp';">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <button class="view-btn" data-name="${p.name}">View Details</button>
      <button class="fav-btn" data-name="${p.name}">${favs.includes(p.name) ? "❤️ Saved" : "♡ Save to Favourites"}</button>
    </article>
  `).join("");

  container.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const park = parks.find(p => p.name === btn.getAttribute("data-name"));
      if (park) openDialog(park);
    });
  });

  container.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      if (favs.includes(name)) favs = favs.filter(f => f !== name);
      else favs.push(name);
      localStorage.setItem("uganda-favs", JSON.stringify(favs));
      updateFavCount();
      render(filter ? filter.value : "all");
    });
  });
}

if (filter) filter.addEventListener("change", () => render(filter.value));

const clearBtn = document.getElementById("clear-favs");
if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    favs = [];
    localStorage.setItem("uganda-favs", JSON.stringify(favs));
    updateFavCount();
    render(filter ? filter.value : "all");
  });
}

updateFavCount();
render("all");
