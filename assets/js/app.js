/* Ergänzungen des Backends: Benachrichtigungen als gelesen speichern, Passwort anzeigen */
(function () {
  var meta = document.querySelector('meta[name="csrf-token"]');
  window.readAll = function () {
    document.querySelectorAll('.pop-badge').forEach(function (b) { b.remove(); });
    document.querySelectorAll('.pop-item.unread').forEach(function (i) { i.classList.remove('unread'); });
    if (!meta) return;
    var url = document.body.getAttribute('data-base') + 'benachrichtigungen/gelesen';
    fetch(url, { method: 'POST', headers: { 'X-CSRF-Token': meta.content }, credentials: 'same-origin' });
  };
  window.tbTogglePw = function (btn) {
    var inp = btn.parentNode.querySelector('input');
    var show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    btn.querySelector('.material-symbols-outlined').textContent = show ? 'visibility_off' : 'visibility';
    btn.setAttribute('aria-label', show ? 'Passwort verbergen' : 'Passwort anzeigen');
  };
})();
