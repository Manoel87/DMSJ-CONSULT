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

  // Links "Solicitar orçamento" pré-selecionam o serviço no formulário
  var form = document.getElementById("form-orcamento");
  var select = form.elements["servico"];
  document.querySelectorAll("[data-service]").forEach(function (a) {
    a.addEventListener("click", function () {
      var wanted = a.getAttribute("data-service");
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].text === wanted) { select.selectedIndex = i; break; }
      }
    });
  });

  // Formulário -> WhatsApp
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
    window.open(url, "_blank", "noopener");
  });
})();