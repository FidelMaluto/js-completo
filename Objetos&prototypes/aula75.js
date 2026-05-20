// Manipulando Prototypes
function Produto(nome, preco) {
    this.nome = nome,
        this.preco = preco
};

Produto.prototype.aumento = function (percentual) {
    this.preco = this.preco + (this.preco * (percentual / 100));
}
Produto.prototype.desconto = function (percentual) {
    this.preco = this.preco - (this.preco * (percentual / 100));
};

const pro2 = {
    nome: 'bidão',
    preco: 3.76
}

const pro3 = Object.create(Produto.prototype);
    pro3.nome = 'brinco',
    pro3.preco = 80

Object.setPrototypeOf(pro2, Produto.prototype);

const pro1 = new Produto('camisa', 2.90);

pro1.desconto(10);
pro2.desconto(80);
pro3.desconto(75);
console.log(pro1);
console.log(pro2);
console.log(pro3);