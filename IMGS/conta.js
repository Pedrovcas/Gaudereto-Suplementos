/* =====================================================
   CONTA DO USUÁRIO  (saudação no cabeçalho)
   Carregado em todas as páginas.
   O selo/contador do carrinho é controlado por IMGS/carrinho.js.
   ===================================================== */
(function () {
  "use strict";

  function lerJSON(chave) {
    try { return JSON.parse(localStorage.getItem(chave)); } catch (e) { return null; }
  }

  var linkLogin = document.querySelector('.header-icons a[href="login.html"]');
  var usuario = lerJSON('gs_usuario');

  if (usuario && usuario.nome && linkLogin) {
    var primeiroNome = String(usuario.nome).trim().split(/\s+/)[0];
    linkLogin.textContent = 'Olá, ' + primeiroNome;
    linkLogin.title = 'Minha conta';
    linkLogin.setAttribute('href', 'minha-conta.html');
    linkLogin.setAttribute('aria-label', 'Minha conta de ' + usuario.nome);
  }
})();
