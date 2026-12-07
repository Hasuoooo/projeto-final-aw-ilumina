const btnTema = document.getElementById("btn-tema");

if (btnTema) {
  btnTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-escuro");
    const escuro = document.body.classList.contains("modo-escuro");
    btnTema.textContent = escuro ? "☀️" : "🌙";
  });
}


const trilha = document.querySelector(".cards_ultimas_dicas");
const cards = document.querySelectorAll(".cards_ultimas_dicas .dica");
const btnAnterior = document.querySelector(".carrossel_btn.anterior");
const btnProximo = document.querySelector(".carrossel_btn.proximo");
const indicadores = document.querySelector(".carrossel_indicadores");

let indice = 0;

function totalSlides() {
  const visiveis = window.innerWidth <= 700 ? 1 : 3;
  return Math.max(1, cards.length - visiveis + 1);
}

function criarBolinhas() {
  if (!indicadores) return;
  indicadores.innerHTML = "";

  for (let i = 0; i < totalSlides(); i++) {
    const bolinha = document.createElement("button");
    bolinha.type = "button";
    bolinha.className = "carrossel_ponto" + (i === indice ? " ativo" : "");
    bolinha.addEventListener("click", () => {
      indice = i;
      moverCarrossel();
    });
    indicadores.appendChild(bolinha);
  }
}

function moverCarrossel() {
  if (!trilha || cards.length === 0) return;

  const max = totalSlides() - 1;
  if (indice > max) indice = 0;
  if (indice < 0) indice = max;

  const larguraCard = cards[0].getBoundingClientRect().width + 28;
  trilha.style.transform = `translateX(-${indice * larguraCard}px)`;

  if (indicadores) {
    const bolinhas = indicadores.querySelectorAll(".carrossel_ponto");
    bolinhas.forEach((b, i) => {
      b.classList.toggle("ativo", i === indice);
    });
  }
}

if (btnProximo) {
  btnProximo.addEventListener("click", () => {
    indice++;
    moverCarrossel();
  });
}

if (btnAnterior) {
  btnAnterior.addEventListener("click", () => {
    indice--;
    moverCarrossel();
  });
}

window.addEventListener("resize", () => {
  criarBolinhas();
  moverCarrossel();
});

criarBolinhas();
moverCarrossel();

// 3. ANIMAÇÃO AO ROLAR A PÁGINA
const elementosAnimados = document.querySelectorAll(".categoria, .dica, .avaliacao");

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