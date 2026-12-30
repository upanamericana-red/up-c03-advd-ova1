/* Botón «Anterior» en la barra de arriba, junto al de avanzar. Lleva a donde lleva el «Anterior» del pie de la
   pantalla y no sale en la portada. El script viene en cada pantalla: el observador se instala una sola vez. */
(() => {
  'use strict';
  if (window.upAnterior) return;
  window.upAnterior = true;
  function poner() {
    const sig = document.querySelector('.ova-topbar [data-ova-next-iconbtn]');
    const pie = document.querySelector('.ova-screen-nav__btn--prev');
    if (!sig || !pie || sig.parentElement.querySelector('.up-anterior')) return;
    const a = document.createElement('a');
    a.className = 'ova-iconbtn up-anterior';
    a.href = pie.getAttribute('href');
    a.title = 'Anterior: ' + pie.querySelector('strong').textContent;
    a.setAttribute('aria-label', a.title);
    a.innerHTML = '<iconify-icon icon="mdi:arrow-left"></iconify-icon>';
    sig.before(a);
  }
  poner();
  new MutationObserver(poner).observe(document.body, { childList: true, subtree: true });
})();
