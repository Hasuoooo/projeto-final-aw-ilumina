const btnTema = document.getElementById("btn-tema");

if (btnTema) {
  btnTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-escuro");
    const escuro = document.body.classList.contains("modo-escuro");
    btnTema.textContent = escuro ? "☀️" : "🌙";
  });
}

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