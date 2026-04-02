
// SELEÇÃO DOS ELEMENTOS

let form = document.getElementById("formCadastro");

let nome = document.getElementById("nome");
let email = document.getElementById("email");
let telefone = document.getElementById("telefone");
let empresa = document.getElementById("empresa");
let cargo = document.getElementById("cargo");

let lista = document.getElementById("listaConvidados");
let mensagemErro = document.getElementById("mensagemErro");
let btnDark = document.getElementById("btnDarkMode");


// MODO ESCURO

btnDark.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});


// CADASTRAR CONVIDADO

form.addEventListener("submit", function (event) {
  event.preventDefault(); // não recarrega a página

  let nomeValor = nome.value.trim();
  let emailValor = email.value.trim();
  let telefoneValor = telefone.value.trim();
  let empresaValor = empresa.value.trim();
  let cargoValor = cargo.value.trim();

  // VALIDAÇÃO
  if (
    nomeValor == "" ||
    emailValor == "" ||
    telefoneValor == "" ||
    empresaValor == "" ||
    cargoValor == ""
  ) {
    mensagemErro.innerText = "Preencha todos os campos!";
    mensagemErro.style.color = "red";
    return;
  }

  // limpa erro
  mensagemErro.innerText = "";

 
  // CRIAR CARD
  
  let card = document.createElement("div");
  card.classList.add("card");

  let info = document.createElement("p");
  info.innerText =
    "Nome: " +
    nomeValor +
    " | Email: " +
    emailValor +
    " | Telefone: " +
    telefoneValor +
    " | Empresa: " +
    empresaValor +
    " | Cargo: " +
    cargoValor;

  let btnRemover = document.createElement("button");
  btnRemover.innerText = "Remover";

  // evento remover
  btnRemover.addEventListener("click", function () {
    card.remove();
  });

  // montar card
  card.appendChild(info);
  card.appendChild(btnRemover);

  // adicionar na lista
  lista.appendChild(card);

  // limpar formulário
  form.reset();
});


// TECLA ESC LIMPA FORMULÁRIO

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    form.reset();
    mensagemErro.innerText = "";
  }
});
