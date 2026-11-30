/* Plataforma de cursos — comportamento comum a todas as páginas.
   Incluir no <head> com: <script src="../assets/plataforma.js"></script>
   (antes do CSS pintar, para o tema não piscar).
   Faz: tema claro/escuro salvo, menu lateral no celular (com foco e aria),
   link "Pular para o conteúdo" sem trocar a rota, nome acessível do logo,
   e abre as respostas-modelo ao imprimir. */
(function () {
  var KEY = 'plataforma-tema';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'dark' || saved === 'light') document.documentElement.setAttribute('data-theme', saved);

  function q(s) { return document.querySelector(s); }
  function isDark() { return document.documentElement.getAttribute('data-theme') === 'dark'; }
  function syncTema() {
    document.querySelectorAll('[data-action="tema"]').forEach(function (b) {
      b.setAttribute('aria-pressed', isDark() ? 'true' : 'false');
      if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', 'Alternar tema claro/escuro');
    });
  }
  function mobile() { return window.matchMedia('(max-width:960px)').matches; }
  function setInert(on) {
    ['.main', 'main', '.topbar .logo', '.topbar .spacer ~ *'].forEach(function (s) {
      document.querySelectorAll(s).forEach(function (el) { if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); });
    });
  }

  window.Plataforma = {
    alternarTema: function () {
      var novo = isDark() ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', novo);
      try { localStorage.setItem(KEY, novo); } catch (e) {}
      syncTema();
    },
    abrirMenu: function (abrir) {
      var body = document.body;
      var aberto = abrir === undefined ? !body.classList.contains('sidebar-open') : !!abrir;
      var estava = body.classList.contains('sidebar-open');
      body.classList.toggle('sidebar-open', aberto);
      var btn = q('.menu-toggle');
      if (btn) { btn.setAttribute('aria-expanded', aberto ? 'true' : 'false'); }
      if (!mobile()) return;
      setInert(aberto);
      if (aberto && !estava) {
        var alvo = q('.sidebar .course-nav a, .sidebar a, .sidebar button');
        if (alvo) setTimeout(function () { alvo.focus(); }, 30);
      } else if (!aberto && estava && btn) {
        btn.focus();
      }
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    syncTema();
    var btn = q('.menu-toggle'), side = q('.sidebar');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      if (side) { if (!side.id) side.id = 'sidebar'; btn.setAttribute('aria-controls', side.id); }
    }
    var logo = q('.topbar .logo');
    if (logo && !logo.getAttribute('aria-label')) logo.setAttribute('aria-label', 'Estudos UVV – meus cursos');
    var main = document.getElementById('conteudo');
    if (main && !main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
    // blocos de código roláveis acessíveis pelo teclado
    document.querySelectorAll('pre').forEach(function (p) { if (!p.hasAttribute('tabindex')) p.setAttribute('tabindex', '0'); });
  });

  document.addEventListener('click', function (e) {
    // "Pular para o conteúdo": foca o <main> sem mudar o hash (não quebra o roteador)
    var skip = e.target.closest('.skip');
    if (skip) {
      var m = document.getElementById('conteudo');
      if (m) { e.preventDefault(); m.setAttribute('tabindex', '-1'); m.focus(); }
      return;
    }
    var t = e.target.closest('[data-action]');
    if (t) {
      if (t.dataset.action === 'tema') Plataforma.alternarTema();
      if (t.dataset.action === 'menu') Plataforma.abrirMenu();
      return;
    }
    // fecha o menu lateral ao escolher uma aula ou clicar fora (celular)
    if (document.body.classList.contains('sidebar-open') && (e.target.closest('.sidebar a') || e.target.classList.contains('sidebar-backdrop'))) Plataforma.abrirMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('sidebar-open')) Plataforma.abrirMenu(false);
  });
  window.addEventListener('resize', function () { if (!mobile()) setInert(false); });

  // Impressão: abre todas as respostas-modelo e devolve o estado depois
  var abertos = [];
  window.addEventListener('beforeprint', function () {
    abertos = [];
    document.querySelectorAll('details').forEach(function (d) { if (!d.open) { abertos.push(d); d.open = true; } });
  });
  window.addEventListener('afterprint', function () { abertos.forEach(function (d) { d.open = false; }); abertos = []; });
})();
