function somar (a,b){
    return a + b;
}
function subtrair (a,b){
    a - b;
}
function callBack(a,b,fn){
    fn(a,b);
}
const valorsoma = callBack(5,8, somar);
const valorsubtr = callBack (5,8, subtrair);
console.log ("soma:" + valorsoma);
console.log("subtração:" + valorsubtr);
