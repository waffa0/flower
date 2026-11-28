const FORM_URL = 'https://script.google.com/macros/s/AKfycbzvK8M2b--E5W7jmf0R0N8kUbjATMEVhHY4cjhX4V1YhS12h6awlk-6WKTWAASayQszgA/exec';

const form = document.querySelector('#order-form');
const bouquet = form.elements.namedItem('bouquet');
const submitButton = form.querySelector('button[type="submit"]');

form.action = FORM_URL;
submitButton.disabled = false;

for (const link of document.querySelectorAll('[data-bouquet]')) {
  link.addEventListener('click', () => {
    bouquet.value = link.dataset.bouquet;
  });
}

// Обычная отправка формы открывает страницу с ответом Apps Script.
form.addEventListener('submit', () => {
  submitButton.disabled = true;
  submitButton.textContent = 'Отправляем…';
});

window.addEventListener('pageshow', () => {
  submitButton.disabled = false;
  submitButton.textContent = 'Отправить заявку';
});
