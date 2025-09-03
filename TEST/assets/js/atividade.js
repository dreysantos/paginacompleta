// Primeira questão:
function cumprimentar(Nome) {
    return "Olá " + Nome + "!";
}
console.log(cumprimentar("Andrey"));

//Segunda questão:
function idadeemdias(idade) {
    return idade * 365;
}
console.log(idadeemdias(16));

//Terceira questão
function maiorigual(num1, num2) {
    return num1 >= num2;
}
console.log(maiorigual(10, 50));

//Quarta Questão

/* a ideia é somar (A),  varias vezes para simular multiplicaçao
o math.abd pega o valor de b, pois nao podemos repi                            utir negativo se b for negativo inverte o valor  do sinal do resultado e o for repe6te o numero de a pelo numero de vezes de b

*/
function multiplicar(a, b) {
    let resultado = 0;
    const positivo = Math.abs(b);
    for (let i = 0; i < positivo; i++) {
        resultado += a;
    }
    return b < 0 ? - resultado : resultado;
}
console.log(multiplicar(5, -7));

//Quinta questão
/*  a funçao junta as palavras varias vezes 
começams com um resultado vazio e cada repetiçao do for,adicionamos a palavra variavel
se a palavra for dax code e vezes for 3 o resulotado ser ( dax code 3 vezes)*/
function repetir(texto, vezes) {
    let resultado = "";
    for (let i = 0; i < vezes; i++) {
        resultado += texto;
    }
    return resultado;
}
console.log(repetir("code", 3));

//Sexta Questão
/*  o primeiro item  do array é 0 o ultim item é 1 e retorna um novo dentro do array exemplo na questao abaixo*/
//Sexta Questão
/*  o primeiro item  do array é 0 o ultim item é 1 e
 retorna um novo dentro do array exemplo na questao abaixo*/
function firstlast(array) {
    return [array[0], array[array.length - 1] ];
}
console.log(firstlast([1, 2, 3]));

//setima Questão
/* se vc altera um objeto o original muda tbm se for a msm referencia
ent usamos o operador spread(...) para copiar as propriedade do origial para o novo assim vc modiica  a copia sem muda o original */
function copiarobjeto(objetooriginal) {
    const copia = { ...objetooriginal };
    return copia;
}
const original = { Nome: "Maria", Idade: 30 };
const novo = copiarobjeto(original);
novo.Nome = "joao";

console.log(original.Nome);
console.log(novo.Nome);

//oitava questão
/* i % 2 === 0 verifica se o indice é par 
array[i] % 2 === 0 verifica se o valor no indice é par 
se os dois e verdario adiciona no resultado*/
function tudopar(array){
    let resultado =[];
    for (let i = 0; i < array.length; i++)
{
if (array[i] % 2 === 0){
    resultado.push(array[i]);
}
}   
return resultado;
}
console.log(tudopar([1,2,3,4]));
console.log(tudopar([10,70,22,45]));
//Nona Questão 
