// DOM => Document Object Model

// Script de manipulação DOM

//getElemntById => variável simples - Id é sempre única 
let titulo = document.getElementById("titulo"); // busca no html com o id correspondente
console.log(titulo);
titulo.innerText = "Outro título para o site"; // modifica o conteúdo da Id

//getElementByTagName => vetor (Array) de elementos 
let paragrafo = document.getElementsByTagName("p"); // html => p
paragrafo[0].innerText="Exemplo de Parágrafo modificado por DOM"; //modificar o Style do elemento

//getElementByClassName => Vetor de elementos 
let escricao = document.getElementsByClassName("descrição");
//modiicar elementos do array
for(let i=0; i<descricao.length; i++){
    descricao[i].style.color = "blue";

}

//querySelector => variavel siples = seleciona sempre o primeiro elemento com a seletor
let p = document.querySelectorAll(".descricao");
descricaoAll.forEach(e => e.style.fontWeight = "bold");

// eventos listener (ouvintes)

//chamar pelo nome da função 
function MudarCorFundo(){
    let body = document.querySelector("body");
    body.sstyle.backgroundColor = "green";

}

//chamar iretamente no script o ouvinte
document.getElementById("btnColor").addEventListener("click", outraCor);

function OutraCor(){
    let body = document.querySelector("body");
    body.style.background = "orange";
}