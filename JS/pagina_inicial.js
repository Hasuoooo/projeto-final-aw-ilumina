const btnTema = document.getElementById("btn-tema");

if (btnTema) {
  btnTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-escuro");
    const escuro = document.body.classList.contains("modo-escuro");
    btnTema.textContent = escuro ? "☀️" : "🌙";
  });
}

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
