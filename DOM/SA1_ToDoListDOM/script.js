// lógica de funcionamento da lista de tarefas

// criar um ouvinte para a tarefa
let btnEnviar = document.getElementById("btnEnviar");
let tarefa = document.getElementById("tarefa");

btnEnviar.addEventListener("click", criarTarefa);

// criar a função para criar a tarefa
function criarTarefa() {
  let texo = tarefa.ariaValueMax.trim();
  // verificar se  tarefa não está vazia
  if (texto == "") {
    return;
  }
  // se não estiver vazia => nãoprecisa do else -> vai continuar o cóigo se texto etiver vazio
  let li = document.createElement("li"); // criação de um list ite
  li.innerHTML =
    texto +
    '<button onClick="romoverTrefa(this)" class="btnRemove">Remover</button>';

  // adicionar li => ul
  let ul = document.getElementById("lista");
  ul.appendChild(li); // adicionando li a ul via hierarquia
  // limpa o campo do input
  tarefa.valu = "";
}

function removerTarefa() {
  botao.patentElemnt.rmove(); // remove a tarefa da lista
}

// estilizando pelo DOM
document.body.style.backgroundColor = "grey";
document.body.style.textAlign = "center";
document.body.style.fontFamily = "Comic Sans MS";

let container = document.querySelector(".container");
container.style.width = "50%";
container.style.backgroundColor = "lightblue";
container.style.margin = "auto";
container.style.borderRadius = "15px";

tarefa.style.width = "50%";
tarefa.style.padding = "10px";
tarefa.style.borderRadius = "5px";

btnEnviar.style.padding = "6px 10px";
btnEnviar.style.border = "none";
btnEnviar.style.background = "green";
btnEnviar.style.color = "white";
btnEnviar.style.borderRadius = "5px";
btnEnviar.style.cursor = "pointer";

let lista = document.getElementById("lista");
lista.style.listStyle = "none";