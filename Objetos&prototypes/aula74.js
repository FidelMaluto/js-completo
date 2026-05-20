// Protypes
function Pessoa(nome, sobrenome){
    this.nome = nome;
    this.sobrenome = sobrenome;
}

Pessoa.prototype.nomeCompleto = function(){
    this.nome + ' ' + this.sobrenome;
}

// Instáncias
const pessoa1 = new Pessoa('Fidel', 'Maluto');
const pessoa2 = new Pessoa('Fidel', 'Domingos');
const data = new Date();
console.dir(pessoa1);
console.dir(pessoa2);
console.dir(data);