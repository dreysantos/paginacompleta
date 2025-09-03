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