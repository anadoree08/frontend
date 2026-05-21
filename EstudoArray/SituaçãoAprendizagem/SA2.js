//Correção da Situação de Aprendizagem 2 - Gerenciamento de notas dos alunos

// 1° passo - cadastrar alunos
// Saber o número de alunos
// Cada aluno tem 3 notas
// Calcular a média do aluno
// Identificar o status do aluno (aprovado/reprovado)
// Imprimir as notas em formato de tabela


let matrizNota = []; //declaração de um vetor

let quantAlunos; //undefined

var prompt = required("prompt-sync");

quantAlunos = Number(prompt("Quantos alunos tem na sala"));

// Cadastrar notas dos alunos 

for(let i=0; i<quantAlunos; i++){
    matrizNota[i]=[]; // Cria um vetor dentro de um vetor / cria uma lista para cada aluno
    for(let j=0; j<3; j++){
        console.log(`Nota${j+1} do Aluno${i+1}`);
        matrizNota[1][j] = Number(prompt());
    }
}

// Imprimir a tabela

console.log(matrizNota);

// Calcular a média do aluno

for(let i=0; i<quantAlunos; i++){
    let media = matrizNota[i].reduce((soma, nota)=>soma+nota)/3;
    console.log(`A média do aluno${i+1}= ${media.toFixed(2)}`);
    // Verificar o Status do Aluno
    if(media>=7){
        console.log("Aprovado");
    } else{
        console.log("Reprovado")
    }
}