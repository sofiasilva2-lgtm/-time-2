// script.js

const body = document.body;
const toggleContrastBtn = document.getElementById('toggle-contrast');
const increaseFontBtn = document.getElementById('increase-font');
const decreaseFontBtn = document.getElementById('decrease-font');

// 1. Alto Contraste
toggleContrastBtn.addEventListener('click', () => {
    body.classList.toggle('high-contrast');
    // Salva a preferência no localStorage
    localStorage.setItem('contrast', body.classList.contains('high-contrast') ? 'on' : 'off');
});

// Carrega a preferência de contraste ao carregar a página
if (localStorage.getItem('contrast') === 'on') {
    body.classList.add('high-contrast');
}

// 2. Tamanho da Fonte
let currentFontSize = 100; // Porcentagem

increaseFontBtn.addEventListener('click', () => {
    currentFontSize = Math.min(200, currentFontSize + 10); // Limite de 200%
    body.style.fontSize = `${currentFontSize}%`;
    localStorage.setItem('fontSize', currentFontSize);
});

decreaseFontBtn.addEventListener('click', () => {
    currentFontSize = Math.max(80, currentFontSize - 10); // Limite de 80%
    body.style.fontSize = `${currentFontSize}%`;
    localStorage.setItem('fontSize', currentFontSize);
});

// Carrega a preferência de fonte ao carregar a página
const savedFontSize = localStorage.getItem('fontSize');
if (savedFontSize) {
    currentFontSize = parseInt(savedFontSize);
    body.style.fontSize = `${currentFontSize}%`;
}