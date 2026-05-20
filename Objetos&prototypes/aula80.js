// Facture function & object --- Mixing
const falar = {
    falar() {
        console.log(`${this.nome} está falando`);
    },
};

const beber = {
    beber() {
        console.log(`${this.nome} está bebendo`);
    },
};

const correr = {
    correr() {
        console.log(`${this.nome} está correndo`);
    }
};

// const pessoaPrototype = {...beber, ...falar, ...correr}; // SpridOperato;
const pessoaPrototype = Object.assign({}, falar, beber, correr);

function criaPessoa(nome, sobrenome) {
    return Object.create(pessoaPrototype, {
        nome: { value: nome },
        sobrenome: { value: sobrenome }
    });
}


const p1 = criaPessoa('Fidel', 'Maluto');
const p2 = criaPessoa('Dom', 'Maluto');
const p3 = criaPessoa('Maluto', 'Domingos');

console.log(p1);
console.log(p2);
console.log(p3);
