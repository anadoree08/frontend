//matrizes

let matriz = [
    [9,8,7],
    [6,5,4],
    [3,2,1]
];

let matrizMista = [
    ["João", 25, "19-999999999"],
    ["Maria", 22, "11-111111111"],
    ["Joana", 18, "22-222222222"]
]

//busca de item na matriz

console.log(matrizMista[1][0]); //Maria

console.log(matrizMista[2][2]); //22-222222222

//interando sobre a matriz (for aninhado)

for(let i=0; i<matriz.length; i++){
    for(let j=0; j<matriz[i].length; j++){
        console.log(matriz[i][j]);
    }
}