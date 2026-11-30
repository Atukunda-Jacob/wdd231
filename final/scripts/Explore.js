document.getElementById('currentyear').textContent = new Date().getFullYear();
document.getElementById('lastModified').textContent = `Last Modified: ${document.lastModified}`;

const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('main-nav');
menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

const tipsBtn = document.getElementById('learn-more-btn');
const tipsText = document.getElementById('tips-text');
tipsBtn.addEventListener('click', () => {
  tipsText.classList.toggle('hidden');
});
