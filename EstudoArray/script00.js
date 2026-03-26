//declaração de um array
let array = []; //array dinâmico

//tipos de array
let arrayNumerico = [1,2,3,4,5,6,7,8,9];
let arrayTexto = ["Sapato", "Chinelo", "Tamanco"];
let arrayMisto = [1, "José", true];

//tamanho de um array(length)
console.log(arrayNumerico.length); //9

//acessar a posição de um array
console.log(arrayTexto[1]); //Chinelo

//adicionar elementos no array
// push / unshift

//no final
arrayTexto.push("Tênis");
console.log(arrayTexto);

//no começo
arrayTexto.unshift("Sandália");
console.log(arrayTexto)

//trocar valor de um elemento 
arrayTexto[2] = "Crocs";
console.log(arrayTexto);
//substitui o elemento da 3° posição [2] por Crocs

//remover elementos no arrray
// Shift / pop

//no começo
arrayTexto.shift();
console.log(arrayTexto);

//no final
arrayTexto.pop();
console.log(arrayTexto);

//laços de repetição

//percorrer um array com for 
for(let i=0; i<arrayNumerico.length; i++){
    console.log([`indice[${i}] = ${arrayNumerico[i]}`]); //forma moderna de incluir texto ``
}

//forEach (para cada elemento do array) => só pode ser usada em um array
arrayMisto.forEach(e => {
    console.log(e);
})

//métodos úteis de arrays

//indexOf
console.log(arrayNumerico.indexOf(5)); //4
console.log(arrayNumerico.indexOf(10)); //-1 (elemento inexistente)

//remover elemento de uma posição
//Splice
arrayMisto.splice(2,1); //remove o elemento do índice 2, por uma única vez
console.log(arrayMisto);
