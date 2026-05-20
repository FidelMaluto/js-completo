function Produto(nome, preco){
    this.nome = nome
    this.preco = preco
};

Produto.prototype.aumento = function(quantia){
    this.preco += quantia;
};

Produto.prototype.desconto = function(quantia){
    this.preco -= quantia;
};

Produto.prototype.aumento = function(percentual){
    this.preco = this.preco + (this.preco * (percentual / 100));
}

// Produto Camiseta
function Camiseta(nome, preco, cor){
    Produto.call(this, nome, preco);//Herdando os valores do pai (Produto)
    this.cor = cor;
}

// Produto Caneca
function Caneca(nome, preco, material, estoque){
    Produto.call(this, nome, preco);//Herdando os valores do pai (Produto)
    this.material = material;

    Object.defineProperty(this, 'estoque', {
        enumerable: true,
        configurable: false,
        get: function(){
            return estoque;
        },
        set: function(valor){
            if(typeof valor !== 'number') return;
            estoque = valor;
        }
    });
};

// Parte Caneca
Caneca.prototype = Object.create(Produto.prototype);
Caneca.prototype.constructor = Caneca;
// Parte CAmiseta
Camiseta.prototype = Object.create(Produto.prototype);
Camiseta.prototype.constructor = Camiseta;

const produto = new Produto('Anta', 123);
const camiseta = new Camiseta('Nike', 122, 'Preto e Branco');
const caneca = new Caneca('CoffeeCan', 12.78, 'Vidro', 2);

camiseta.aumento(100);
caneca.desconto(2.78);

// console.log(produto);
// console.log(camiseta);
console.log(caneca);
