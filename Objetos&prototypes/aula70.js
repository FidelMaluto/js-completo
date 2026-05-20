// // Objeto literal
// const pessoa = {
//     nome: 'Fidel',
//     sobrenome: 'Dimingos'
// };
// delete pessoa.nome;

// // Objeto construtor
// const pessoa1 = new Object();
// pessoa1.nome = 'Fidel';
// pessoa1.sobrenome = 'Domingos';
// pessoa1.idade = 51;
// pessoa1.Falar = function(){
//     return (`${pessoa1.nome} está falando seu nome.`);
// };
// pessoa1.DataNasc = function(){
//     const anoAtual = new Date();
//     return (`Seu ano de nascimento é ${anoAtual.getFullYear() - this.idade}`);
// }
// for(let chave in pessoa1){
//     console.log(pessoa1[chave]);
// };

// Objetis com Factory Function
function criaPessoa(nome, sobrenome){
    return{
        nome,
        sobrenome,
        get nomeCompleto(){
            return `${this.nome} ${this.sobrenome}`;
        }
    };
}
const p1 = criaPessoa('Fidel', 'Maluto');
console.log(p1.nomeCompleto);

// Objeto com Contructor Function
function Pessoa(nome, sobrenome){
        this.nome = nome,
        this.sobrenome = sobrenome

        Object.freeze(this); // Congela o Objeto / não permitindo mudanças
} 
const p2 = new Pessoa('Domingos', 'Deby');
p2.nome = 'Fidel';
const p3 = new Pessoa('Lweji', 'Deby');
console.log(p2);
console.log(p3);