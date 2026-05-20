class Cachorro {
    constructor(nome) {
        this.nome = nome
    }

    latir() {
        console.log(`${this.nome} está latindo (auu auu)`);
    }
}

module.exports = Cachorro;
