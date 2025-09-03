/*const pessoa ={
    nome : "Andrey",
    idade: 16,
    profissao:"Estudante",
}
console.log("Meu nome é " + pessoa.nome , "Minha Idade é " + pessoa.idade , "Minha profissao é " + pessoa.profissao);
*/

/*const aluno = {
    nome:"Andrey",
    idade:16,   

    apresentar: function () {
        return "meu nome é " + this.nome + "e eu tenho " + this.idade + " anos"
    }
}
let minhaApresentaca = aluno.apresentar();
console.log(minhaApresentaca);
*/

function pessoa(nome,profissao,idade){
    this.nome = nome
    this.idade = idade
    this.profissao = profissao
    
    this.apresentacao = function(){
        console.log("Olá,meu nome é " + this.nome + " Minha idade é " + this.idade + " M inha profissao é " + this.profissao );
    }
}
console.clear()

const pessoa1 = new pessoa("pessoa 1", 20, " progamador")
const pessoa2 = new pessoa("pessoa 2", 12, " vagabundo")
const pessoa3 = new pessoa("pessoa 3", 16, " estudante")

pessoa1.apresentacao()
pessoa2.apresentacao()
pessoa3.apresentacao()