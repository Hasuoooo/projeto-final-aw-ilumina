const btnTema = document.getElementById("btn-tema");

if (btnTema) {
  btnTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-escuro");
    const escuro = document.body.classList.contains("modo-escuro");
    btnTema.textContent = escuro ? "☀️" : "🌙";
  });
}

// CARROSSEL
const janela = document.querySelector(".janela_dicas");
const btnAnterior = document.querySelector(".carrossel_btn.anterior");
const btnProximo = document.querySelector(".carrossel_btn.proximo");

// Avançar as dicas
btnProximo.addEventListener("click", () => {
  janela.scrollBy({
    left: 300,
    behavior: "smooth"
  });
});

// Voltar as dicas
btnAnterior.addEventListener("click", () => {
  janela.scrollBy({
    left: -300,
    behavior: "smooth"
  });
});

const elementosAnimados = document.querySelectorAll(
  ".categoria, .dica, .avaliacao",
);

elementosAnimados.forEach((el) => {
  el.classList.add("aparecer");
});

function verificarRolagem() {
  const alturaTela = window.innerHeight * 0.88;

  elementosAnimados.forEach((el) => {
    if (el.getBoundingClientRect().top < alturaTela) {
      el.classList.add("mostrar");
    }
  });
}

window.addEventListener("scroll", verificarRolagem);
verificarRolagem();
