// FACTORY FUNCTION
// ESTRUCTORE FANCTION
function criarPessoa(nome, sobrenome, altura, peso) {
    return {
        nome,
        sobrenome,
        // Getter
        get nomeCompleto() {
            return `${this.nome} ${this.sobrenome}`;
        },

        // Setter
        set nomeCompleto(valor) {
            valor = valor.split(' ');
            this.nome = valor.shift();
            this.sobrenome = valor.join(' ');
        },

        fala(assunto) {
            return `${this.nome} está ${assunto}.`;
        },
        altura,
        peso,
        // Getter -> trnasformando a função em parâmetro
        get imc() {
            const ind = this.peso / (this.altura ** 2);
            return ind.toFixed(2);
        }
    };
}

// const p1 = criarPessoa('Fidel', 'Domingos', 1.6, 45);
// p1.nomeCompleto = 'Deby João Maria'
// console.log(p1.nomeCompleto)
// console.log(p1.nome);
// console.log(p1.sobrenome);
// console.log(p1.fala('Construindo a sua carreira.'));

const p1 = criarPessoa('Fidel', 'Deby', 1.2, 45);
const p2 = criarPessoa('Domingos', 'Deby', 1.5, 60);
const p3 = criarPessoa('Maluto', 'Deby', 1.8, 80);

console.log(p1.fala('Estudando JS'));
console.log(p1.imc);
console.log(p2.fala('Estudando JS'));
console.log(p2.imc);
console.log(p3.fala('Estudando JS'));
console.log(p3.imc);
