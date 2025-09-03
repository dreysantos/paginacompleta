function calcular(a,b, cb){
    return cb(a,b);
}

const somar = (a,b) => a + b;
const subtracao = (a,b) => a - b;
const multiplicacao = (a,b) => a * b;
const divisao = (a, b) => b !== 0 ? a / b : "Erro: Divisão por zero!"; 
const resto = (a,b) => a % b;
const potencia = (a,b) => a ** b;
const raizquadrada = (a) => Math.sqrt(a);

console.log(calcular(10,5, somar));
console.log(calcular(10,5,subtracao));

console.log(calcular(10,5,multiplicacao));
console.log(calcular(10,5,divisao));
console.log(calcular(10,5,resto));
console.log(calcular(2,3,potencia));
console.log(calcular(144, 0,raizquadrada));