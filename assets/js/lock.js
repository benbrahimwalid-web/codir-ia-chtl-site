/* Lock client — CODIR IA · CHTL × UniHA */
(function() {
  var PASSWORD = 'TARBES2026';
  var STORAGE_KEY = 'codir-chtl-auth';
  var HASH = btoa(PASSWORD);

  if (sessionStorage.getItem(STORAGE_KEY) === HASH) return;

  document.documentElement.style.overflow = 'hidden';

  var overlay = document.createElement('div');
  overlay.className = 'lock-overlay';
  overlay.innerHTML =
    '<div class="lock-box">' +
      '<div class="lock-brand">CODIR IA · CHTL × UniHA</div>' +
      '<h1 class="lock-title">Kit privé</h1>' +
      '<p class="lock-sub">Ce site est réservé aux participants de la conférence CODIR du 12-13 mai 2026.</p>' +
      '<form class="lock-form" id="lock-form">' +
        '<input type="password" id="lock-input" placeholder="Mot de passe" autocomplete="off" autofocus>' +
        '<button type="submit">Entrer</button>' +
      '</form>' +
      '<p class="lock-error" id="lock-error" style="visibility:hidden">Mot de passe incorrect.</p>' +
      '<p class="lock-foot">Le mot de passe vous a été communiqué en ouverture de la session.</p>' +
    '</div>';

  function attach() {
    document.body.appendChild(overlay);
    var form = document.getElementById('lock-form');
    var input = document.getElementById('lock-input');
    var err = document.getElementById('lock-error');
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      if (input.value === PASSWORD) {
        sessionStorage.setItem(STORAGE_KEY, btoa(input.value));
        overlay.remove();
        document.documentElement.style.overflow = '';
      } else {
        err.style.visibility = 'visible';
        input.value = '';
        input.focus();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attach);
  } else {
    attach();
  }
})();
