const btnTema = document.getElementById("btn-tema");

if (btnTema) {
  btnTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-escuro");
    const escuro = document.body.classList.contains("modo-escuro");
    btnTema.textContent = escuro ? "☀️" : "🌙";
  });
}

const janela = document.querySelector(".janela_dicas");
const btnAnterior = document.querySelector(".carrossel_btn.anterior");
const btnProximo = document.querySelector(".carrossel_btn.proximo");

btnProximo.addEventListener("click", () => {
  janela.scrollBy({
    left: 300,
    behavior: "smooth"
  });
});

btnAnterior.addEventListener("click", () => {
  janela.scrollBy({
    left: -300,
    behavior: "smooth"
  });
});


const elementosAnimados = document.querySelectorAll(
  ".categoria, .dica, .avaliacao"
);

elementosAnimados.forEach((elemento) => {
  elemento.classList.add("aparecer");
});

function verificarRolagem() {
  elementosAnimados.forEach((elemento) => {
    if (elemento.getBoundingClientRect().top < window.innerHeight * 0.88) {
      elemento.classList.add("mostrar");
    }
  });
}

window.addEventListener("scroll", verificarRolagem);
verificarRolagem();