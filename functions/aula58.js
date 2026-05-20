// FUNÇÃO CONSTRUTORA -> constroi OBJETOS

function Pessoa(nome, sobrenome){
    // Atributos ou métodos públicos
    this.nome = nome;
    this.sobrenome = sobrenome;

    this.metodo = () =>{
        console.log(this.nome + ': Sou um método.');
    };
}

const p1 = new Pessoa('Fidel', 'Maluto');
const p2 = new Pessoa('Filipe', 'Miguel');

p1.metodo();
console.log(p1);
