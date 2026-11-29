// main.js
import { getPlaces } from './data.js';

const grid = document.querySelector('#places-grid');
const filter = document.querySelector('#filter');
const dialog = document.querySelector('#place-dialog');
const dialogContent = document.querySelector('#dialog-content');

let allPlaces = [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function displayPlaces(places) {
  // template literals + map + forEach
  grid.innerHTML = places.map(place => `
    <article class="card">
      <img src="${place.image}" alt="${place.name}" width="600" height="400" loading="lazy">
      <h3>${place.name}</h3>
      <p>${place.location} | $${place.price}</p>
      <button data-id="${place.id}" class="details-btn">View Details</button>
      <button data-fav="${place.id}" class="fav-btn">${favorites.includes(place.id) ? '★ Saved' : '☆ Save'}</button>
    </article>
  `).join('');
}

async function init() {
  allPlaces = await getPlaces();
  displayPlaces(allPlaces);
}

// Filter - uses filter method
filter.addEventListener('change', () => {
  const value = filter.value;
  const filtered = value === 'all' ? allPlaces : allPlaces.filter(p => p.category === value);
  displayPlaces(filtered);
});

// Modal + localStorage
grid.addEventListener('click', (e) => {
  if (e.target.classList.contains('details-btn')) {
    const id = Number(e.target.dataset.id);
    const place = allPlaces.find(p => p.id === id);
    dialogContent.innerHTML = `<h3>${place.name}</h3><p>${place.description}</p><p>Price: $${place.price}</p>`;
    dialog.showModal();
  }
  if (e.target.classList.contains('fav-btn')) {
    const id = Number(e.target.dataset.fav);
    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    displayPlaces(allPlaces);
  }
});

document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());

init();
