
// ===== Footer =====
const yearEl = document.getElementById("currentyear");
if (yearEl) yearEl.textContent = new Date().getFullYear();
const modEl = document.getElementById("lastModified");
if (modEl) modEl.textContent = document.lastModified;

// ===== Find the container - works with any of these IDs =====
const container = document.getElementById("parks")
  || document.getElementById("park-list")
  || document.getElementById("explore-grid")
  || document.getElementById("cards")
  || document.querySelector(".parks-grid")
  || document.querySelector(".grid");

// ===== Dialog =====
const dialog = document.getElementById("park-dialog")
  || document.getElementById("details-dialog")
  || document.querySelector("dialog");
const dialogContent = document.getElementById("dialog-content")
  || document.getElementById("dialog-details");

let allParks = [];
let currentFilter = "all";

// ===== Favourites - Local Storage =====
function getFavs() {
  return JSON.parse(localStorage.getItem("uganda-favourites")) || [];
}
function saveFav(name) {
  const favs = getFavs();
  if (!favs.includes(name)) {
    favs.push(name);
    localStorage.setItem("uganda-favourites", JSON.stringify(favs));
    alert(name + " saved to Favourites!");
  } else {
    alert(name + " is already in Favourites.");
  }
}

// ===== Load Parks =====
async function loadParks() {
  if (!container) return;
  try {
    const res = await fetch("data/parks.json");
    allParks = await res.json();
    renderParks(allParks);
  } catch (e) {
    container.innerHTML = "<p>Parks could not load.</p>";
  }
}

function renderParks(list) {
  if (list.length === 0) {
    container.innerHTML = "<p>No parks found for this filter.</p>";
    return;
  }

  container.innerHTML = list.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <h3>${p.name}</h3>
      <p><strong>Best for:</strong> ${p.best}</p>
      <p><strong>Location:</strong> ${p.location}</p>
      <div class="card-buttons">
        <button class="details-btn" data-name="${p.name}">View Details</button>
        <button class="fav-btn" data-name="${p.name}">❤️ Save</button>
      </div>
    </article>
  `).join("");

  // View Details buttons
  container.querySelectorAll(".details-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const park = allParks.find(x => x.name === btn.dataset.name);
      if (!park) return;
      openDialog(park);
    });
  });

  // Save buttons
  container.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", () => saveFav(btn.dataset.name));
  });
}

function openDialog(park) {
  const html = `
    <h3>${park.name}</h3>
    <img src="${park.image}" alt="${park.name}" style="width:100%;border-radius:8px;">
    <p><strong>Best for:</strong> ${park.best}</p>
    <p><strong>Location:</strong> ${park.location}</p>
    <p>Experience the beauty of ${park.name} — one of Uganda's top destinations. Perfect for ${park.best.toLowerCase()} in ${park.location}.</p>
    <button id="dialog-fav">❤️ Save to Favourites</button>
    <button id="dialog-close">Close</button>
  `;

  if (dialog && dialogContent) {
    dialogContent.innerHTML = html;
    dialog.showModal();
    document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
    document.getElementById("dialog-fav").addEventListener("click", () => saveFav(park.name));
  } else if (dialog) {
    dialog.innerHTML = html;
    dialog.showModal();
    document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
    document.getElementById("dialog-fav").addEventListener("click", () => saveFav(park.name));
  } else {
    alert(`${park.name}\nBest for: ${park.best}\nLocation: ${park.location}`);
  }
}

// ===== Filter Buttons =====
document.querySelectorAll(".filter-btn, [data-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn, [data-filter]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = (btn.dataset.filter || btn.textContent).toLowerCase().trim();
    currentFilter = filter;

    if (filter === "all" || filter === "all parks") {
      renderParks(allParks);
      return;
    }

    const filtered = allParks.filter(p => {
      const text = (p.name + " " + p.best + " " + p.location).toLowerCase();
      if (filter.includes("gorilla")) return text.includes("gorilla");
      if (filter.includes("waterfall") || filter.includes("falls")) return text.includes("waterfall") || text.includes("falls");
      if (filter.includes("safari") || filter.includes("wildlife")) return text.includes("safari") || text.includes("wildlife") || text.includes("game");
      if (filter.includes("beach") || filter.includes("island") || filter.includes("lake")) return text.includes("beach") || text.includes("island") || text.includes("lake");
      if (filter.includes("hiking") || filter.includes("mountain")) return text.includes("hiking") || text.includes("mountain") || text.includes("climbing");
      return text.includes(filter);
    });

    renderParks(filtered);
  });
});

loadParks();
