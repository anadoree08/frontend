//operações avançadas de array

let valores = [10,20,30,40,50];

//map -> criação de novos valores de um array
let ValoresDobro = valores.map(x => x*2);
console.log(ValoresDobro); // 20, 40, 60, 80, 100

// filter -> filtragem de dados de um array
let ValoresFilter = valores.filter(x => x>25)
console.log(ValoresFilter); // 30, 40, 50

// reduce -> transforma um array em variável simples
let soma = valores.reduce((soma,e) => soma+e);
console.log(soma); // 150

// sort -> ordenação de array
let aleatorio = [7,4,2,9,1,5,8,6,3];
console.log(aleatorio);
let ordenado = aleatorio.sort();
console.log(ordenado);

