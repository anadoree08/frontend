// Verificação de Idade

// pedir a idade do usuário
var idade = 18

// converter para número
idade = Number(idade);

// verificar se é menor de idade
if (idade < 18) {
  console.log("Você é menor de idade");
} else {
  console.log("Você é maior de idade");
}


// tabuada do 5 ao 20
let num = 5;
for (let i = 0; i <= 20; i++) {
  console.log("5 x "+i+"="+(i*num));
}

//numeros pares 
for (let i=1; i<=20; 1++){
    let resto = (i%2);
    if(resto == 0){
        console.log(i);
    }
}

