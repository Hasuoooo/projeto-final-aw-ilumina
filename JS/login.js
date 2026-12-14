
const formLogin = document.getElementById("form_login");
const formCadastro = document.getElementById("form_cadastro");

document.getElementById("ir_cadastro").addEventListener("click", function () {
  formLogin.hidden = true;
  formCadastro.hidden = false;
});

document.getElementById("ir_login").addEventListener("click", function () {
  formCadastro.hidden = true;
  formLogin.hidden = false;
});

formCadastro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome_cadastro").value;
  const email = document.getElementById("email_cadastro").value;
  const senha = document.getElementById("senha_cadastro").value;
  const confirmar = document.getElementById("confirmar_senha").value;
  const mensagem = document.getElementById("mensagem_cadastro");

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let existe = false;

  if (senha !== confirmar) {
    mensagem.textContent = "As senhas não são iguais.";
  } else {
    for (let i = 0; i < usuarios.length; i++) {
      if (usuarios[i].email === email) {
        existe = true;
      }
    }

    if (existe) {
      mensagem.textContent = "E-mail já cadastrado.";
    } else {
      usuarios.push({ nome: nome, email: email, senha: senha });

      localStorage.setItem("usuarios", JSON.stringify(usuarios));

      mensagem.textContent = "Cadastro realizado com sucesso!";
      formCadastro.reset();

      formCadastro.hidden = true;
      formLogin.hidden = false;
    }
  }
});

formLogin.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const email = document.getElementById("email_login").value;
  const senha = document.getElementById("senha_login").value;
  const mensagem = document.getElementById("mensagem_login");

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let encontrou = false;

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email === email && usuarios[i].senha === senha) {
      encontrou = true;
    }
  }

  if (encontrou) {
    alert("Login realizado com sucesso!");
    window.location.href = "pagina_inicial.html";
  } else {
    mensagem.textContent = "E-mail ou senha incorretos.";
  }
});

