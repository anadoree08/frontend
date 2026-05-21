"use strict";
//=======================================
// Definição da Interface
//=======================================
//=======================================
// Função para calcular média
//=======================================
function calcularMedia(estudante) {
    let soma = 0;
    estudante.notas.forEach((nota) => {
        soma += nota;
    });
    const media = soma / estudante.notas.length;
    console.log(`Aluno: ${estudante.nome}`);
    console.log(`Média: ${media.toFixed(2)}`);
    if (media >= 7) {
        console.log("Status: Aprovado");
    }
    else {
        console.log("Status: Reprovado");
    }
}
//=======================================
// Execução
//=======================================
const aluno = {
    nome: "Ana",
    notas: [8, 7, 9, 6]
};
calcularMedia(aluno);
