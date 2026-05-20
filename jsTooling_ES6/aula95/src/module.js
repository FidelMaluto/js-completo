const nome = 'Fidel';
const sobrenome = 'Maluto';
const idade = 18

function soma(a, b) {
    return a + b;
}

export class Pessoa {
    constructor(nome, sobrenome) {
        this.nome = nome,
        this.sobrenome = sobrenome
    }
}

export { nome, sobrenome, idade, soma};
