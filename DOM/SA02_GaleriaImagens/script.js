let uploadInput = document.getElementById("upload");
let btnAdd = document.getElementById("addImagem");
let galeria = document.querySelector(".galeria");
let carrossel = document.querySelector(".carrossel");

let imagens = [];
let intervaloCarrossel = null; // controle do intervalo

btnAdd.addEventListener("click", () => {
  let imagemURL = uploadInput.value.trim();
  if (imagemURL === "") return;

  imagens.push(imagemURL);
  atualizarGaleria();
  atualizarCarrossel();
  uploadInput.value = "";
});

function atualizarGaleria() {
  galeria.innerHTML = "";

  imagens.forEach((imagem, index) => {
    let div = document.createElement("div");
    div.classList.add("imagemContainer");

    let img = document.createElement("img");
    img.src = imagem;

    let btnRemove = document.createElement("button");
    btnRemove.innerText = "X";
    btnRemove.classList.add("remove");

    btnRemove.addEventListener("click", () => {
      imagens.splice(index, 1);
      atualizarGaleria();
      atualizarCarrossel();
    });

    div.appendChild(img);
    div.appendChild(btnRemove);
    galeria.appendChild(div);
  });
}

function atualizarCarrossel() {
  carrossel.innerHTML = "";

  imagens.forEach((imagem) => {
    let img = document.createElement("img");
    img.src = imagem;
    img.style.width = "100%";
    carrossel.appendChild(img);
  });

  carrossel.style.width = `${imagens.length * 100}%`;

  iniciarCarrossel();
}

function iniciarCarrossel() {
  if (intervaloCarrossel) {
    clearInterval(intervaloCarrossel); // limpa o anterior
  }

  let index = 0;

  intervaloCarrossel = setInterval(() => {
    if (imagens.length === 0) return;

    index = (index + 1) % imagens.length;

    carrossel.style.transition = `transform 0.5s ease-in-out`; // tempo fixo (mais estável)
    carrossel.style.transform = `translateX(-${(index * 100) / imagens.length}%)`;
  }, 2000);
}
