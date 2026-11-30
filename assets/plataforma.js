/* Plataforma de cursos — comportamento comum (tema e menu lateral no celular).
   Incluir no <head> com: <script src="../assets/plataforma.js"></script>
   (antes do CSS pintar, para o tema não piscar). */
(function () {
  var KEY = 'plataforma-tema';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'dark' || saved === 'light') document.documentElement.setAttribute('data-theme', saved);

  window.Plataforma = {
    alternarTema: function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      var novo = dark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', novo);
      try { localStorage.setItem(KEY, novo); } catch (e) {}
    },
    abrirMenu: function (abrir) {
      document.body.classList.toggle('sidebar-open', abrir === undefined ? !document.body.classList.contains('sidebar-open') : !!abrir);
    }
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-action]');
    if (t) {
      if (t.dataset.action === 'tema') Plataforma.alternarTema();
      if (t.dataset.action === 'menu') Plataforma.abrirMenu();
      return;
    }
    // fecha o menu lateral ao escolher uma aula ou clicar fora (celular)
    if (e.target.closest('.sidebar a') || e.target.classList.contains('sidebar-backdrop')) Plataforma.abrirMenu(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') Plataforma.abrirMenu(false); });
})();
