document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

const menuBtn = document.getElementById("menu");
const nav = document.querySelector("nav");
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

const form = document.getElementById("trip-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const park = document.getElementById("park").value;
    document.getElementById("form-message").textContent = `Thank you, ${name}! We will help you plan your trip to ${park}.`;
  });
}

async function loadParks() {
  try {
    const response = await fetch("data/parks.json");
    const parks = await response.json();
    console.log(parks);
  } catch (error) {
    console.log("Error loading parks:", error);
  }
}
loadParks();
