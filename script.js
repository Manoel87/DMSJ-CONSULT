(function () {
  "use strict";

  var WA_NUMBER = "5531990085384";

  // Ano no rodapé
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // Menu mobile
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  function closeMenu() {
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  }
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  // Formulário -> WhatsApp com a mensagem pronta
  var form = document.getElementById("form-orcamento");
  var err = document.getElementById("form-err");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.elements["nome"].value.trim();
    var empresa = form.elements["empresa"].value.trim();
    var servico = form.elements["servico"].value.trim();
    var mensagem = form.elements["mensagem"].value.trim();

    if (!nome || !empresa || !servico) {
      err.hidden = false;
      return;
    }
    err.hidden = true;

    var texto =
      "Olá! Gostaria de pedir um orçamento com a DMSJ Consultoria.\n\n" +
      "Nome: " + nome + "\n" +
      "Empresa: " + empresa + "\n" +
      "Serviço de interesse: " + servico +
      (mensagem ? "\nMensagem: " + mensagem : "");

    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(texto);

    // Abre em nova aba; se o navegador bloquear o pop-up, abre na mesma aba.
    var w = window.open(url, "_blank");
    if (w) { w.opener = null; } else { window.location.href = url; }
  });
})();