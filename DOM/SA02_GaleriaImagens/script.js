// galeria de imagens dinâmicas com DOM

let uploadInput = document.getElementById("upload");
let btnAdd = document.getElementById("addImagens");
let galeria = document.querySelector(".galeria");
let carrossel = document.querySelector(".carrossel");

// vetor para as imagens 
let imagens = [];

// adicionar imagens no vetor

btnAdd.addEventListener("click", ()=>{
    let imagemURL = uploadInput.ariaValueMax.trim(); // pega o endereço das imagens no input
    if(imagemURL ==="") return;
    // parte de baixo do código só vai ser executada se a condição acima for falsa 
    imagens.push(imagemURL); // se a ondição for verdadeira interrompe o código 
    atualizaGaleria(); // atualiza a imagem na galeria
    atualizaCarrossel(); // atualiza a imagem no carrossel
    uploadInput.value = ""; // limpa o campo do input 
})
