/* Modo demo: se activa solo con ?t=demo (invitados ficticios, nada se envía). */
(function () {
  const TOKEN = 'demo';
  const INVITADOS = ['Laura Pérez', 'Martín Pérez', 'Sofía Pérez'];
  const DIA = 86400000;

  const t = (new URLSearchParams(location.search).get('t') || sessionStorage.getItem('invite_t') || '').trim();
  if (t !== TOKEN) return;

  // Próximo 24 de julio al que le falten al menos 30 días
  const fecha = new Date(new Date().getFullYear(), 6, 24, 17, 0, 0);
  if (fecha - Date.now() < 30 * DIA) fecha.setFullYear(fecha.getFullYear() + 1);

  window.DEMO = { fecha };

  // Sesión precargada: las páginas la usan y no consultan el Apps Script
  sessionStorage.setItem('invite_t', TOKEN);
  sessionStorage.removeItem('invite_sig');
  sessionStorage.setItem('guestData', JSON.stringify({ token: TOKEN, names: INVITADOS }));

  function nota(despuesDe) {
    if (!despuesDe) return;
    const p = document.createElement('p');
    p.textContent = 'Invitación de ejemplo: puedes aceptar o rechazar, no se guarda ni se envía nada.';
    p.style.cssText = 'margin:16px auto 0;text-align:center;font-size:.85rem;opacity:.75;';
    despuesDe.insertAdjacentElement('afterend', p);
  }

  // Portada: fechas coherentes con la cuenta regresiva
  const contenido = document.querySelector('.invitation-content');
  if (contenido) {
    const diaSemana = ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'][fecha.getDay()];
    const textos = document.createTreeWalker(contenido, NodeFilter.SHOW_TEXT);
    while (textos.nextNode()) {
      const n = textos.currentNode;
      if (/2026|VIERNES/.test(n.data)) {
        n.data = n.data.replace('2026', fecha.getFullYear()).replace('VIERNES', diaSemana);
      }
    }
    // "Desde lejos" guarda mensajes reales: fuera de la demo (Netlify reescribe el href sin .html)
    const lejos = contenido.querySelector('a[href*="desde-lejos"]');
    if (lejos) lejos.parentElement.remove();
    nota(document.getElementById('btnRSVP'));
  }

  // RSVP
  nota(document.querySelector('#decision-wrapper .btns'));
})();
