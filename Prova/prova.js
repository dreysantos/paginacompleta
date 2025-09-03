//Andrey T1;
// 23/07/2025

// Q1
let y = 7;
let z = 5;
const x = 2;
y =20 * 2;
z = y * x;
y = z + 1;
console.log (y)
console.log(z)


// Q6
let nome = "andrey";
let sobrenome = "Gabriel";
let idade = "16";
let nascimento = "12/11/2008";

console.log("Meu nome é: "+ nome ,"Meu sobrenome é:" + sobrenome ,"Minha idade é:" + idade, "Eu nasci no dia:" + nascimento);


//Q8
for (let i = 0; i<=7; i++){
    if(i % 2 == 0) console.log(i);
}


//Q3

for (let i = 1; i <= 99; i++){
  if (99 % i === 0)
    console.log(i);
}

//Q5
function verificarParOuImpar(numero) {
  if (numero % 2 === 0) {
    return "Par";
  } else {
    return "Ímpar";
  }
  console.log(verificarParOuImpar);
}
