// Criando classes
class Pessoa{
    constructor(nome, sobrenome){
        this.nome = nome;
        this.sobrenome = sobrenome;
    }
    beber(){
        console.log(`${this.nome} está bebendo água.`);
    }
    correr(){
        console.log(`${this.nome} está correndo no campo.`)
    }
    nomeCompleto(){
        console.log(`${this.nome} ${this.sobrenome}`)
    }
}

const p1 = new Pessoa('Fidel', 'Maluto');
const p2 = new Pessoa('Domingos', 'Maluto');
const p3 = new Pessoa('Deby', 'Maluto');
console.log(p1);
console.log(p2);