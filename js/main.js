/*
  Entree voor JavaScript. Geladen met `defer`: de DOM is beschikbaar.
*/

// TIJDELIJK: controle van de technische basis (zie index.html)
const jsStatus = document.querySelector('[data-js-status]');
if (jsStatus) {
  jsStatus.textContent = 'geladen';
}
