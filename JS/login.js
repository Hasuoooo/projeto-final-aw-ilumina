const formLogin = document.getElementById("form_login");
const formCadastro = document.getElementById("form_cadastro");

const tituloFormulario = document.getElementById("titulo_formulario");
const descricaoFormulario = document.getElementById("descricao_formulario");

const irCadastro = document.getElementById("ir_cadastro");
const irLogin = document.getElementById("ir_login");

// Alternar para o cadastro
irCadastro.addEventListener("click", function () {
  formLogin.hidden = true;
  formCadastro.hidden = false;

  tituloFormulario.textContent = "Crie sua conta";
  descricaoFormulario.textContent = "Cadastre-se para fazer parte da Ilumina.";
});

// Voltar para o login
irLogin.addEventListener("click", function () {
  formCadastro.hidden = true;
  formLogin.hidden = false;

  tituloFormulario.textContent = "Bem-vinda de volta!";
  descricaoFormulario.textContent = "Entre na sua conta para continuar.";
});

// Cadastrar usuário
formCadastro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome_cadastro").value;
  const email = document.getElementById("email_cadastro").value;
  const senha = document.getElementById("senha_cadastro").value;
  const confirmarSenha = document.getElementById("confirmar_senha").value;

  const mensagem = document.getElementById("mensagem_cadastro");

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (senha !== confirmarSenha) {
    mensagem.textContent = "As senhas não são iguais.";
    return;
  }

  const usuarioExiste = usuarios.find(function (usuario) {
    return usuario.email === email;
  });

  if (usuarioExiste) {
    mensagem.textContent = "Esse e-mail já está cadastrado.";
    return;
  }

  const novoUsuario = {
    nome: nome,
    email: email,
    senha: senha,
  };

  usuarios.push(novoUsuario);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  mensagem.textContent = "Conta criada com sucesso! Faça seu login.";

  formCadastro.reset();

  document.getElementById("email_login").value = email;

  formCadastro.hidden = true;
  formLogin.hidden = false;

  tituloFormulario.textContent = "Bem-vinda de volta!";
  descricaoFormulario.textContent = "Entre na sua conta para continuar.";
});

// Fazer login
formLogin.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const email = document.getElementById("email_login").value;
  const senha = document.getElementById("senha_login").value;

  const mensagem = document.getElementById("mensagem_login");

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuarioEncontrado = usuarios.find(function (usuario) {
    return usuario.email === email && usuario.senha === senha;
  });

  if (usuarioEncontrado) {
    localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));

    alert("Login realizado com sucesso! Bem-vinda à Ilumina.");

    window.location.href = "pagina_inicial.html";
  } else {
    mensagem.textContent = "E-mail ou senha incorretos.";
  }
});
