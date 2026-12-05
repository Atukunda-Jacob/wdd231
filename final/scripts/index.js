// ===== Footer =====
document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

// ===== Visit count - Local Storage =====
let visits = Number(localStorage.getItem("uganda-visits")) || 0;
visits++;
localStorage.setItem("uganda-visits", visits);

const visitEl = document.getElementById("visit-message");
if (visitEl) {
  visitEl.textContent = visits === 1
    ? "Welcome! This is your first visit."
    : `Welcome back! You have visited this site ${visits} times.`;
}

// ===== Favourites count - Local Storage =====
const favs = JSON.parse(localStorage.getItem("uganda-favourites")) || [];
const favEl = document.getElementById("fav-count");
if (favEl) favEl.textContent = favs.length;

// ===== Top Highlights - Fetch from data/parks.json =====
async function loadHighlights() {
  const box = document.getElementById("highlights");
  if (!box) return;

  try {
    const res = await fetch("data/parks.json");
    const parks = await res.json();

    box.innerHTML = parks.slice(0, 3).map(p => `
      <article class="card">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <h3>${p.name}</h3>
        <p><strong>Best for:</strong> ${p.best}</p>
        <p><strong>Location:</strong> ${p.location}</p>
        <a href="explore.html">View Details →</a>
      </article>
    `).join("");

  } catch (e) {
    box.innerHTML = "<p>Highlights could not load.</p>";
  }
}

loadHighlights();
