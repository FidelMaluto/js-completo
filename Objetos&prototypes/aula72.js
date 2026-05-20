// defineProperty --> Getter & Setter
function Produto(nome, preco, estoque) {
    this.nome = nome,
        this.preco = preco;

    Object.defineProperty(this, 'estoque', {
        enumerable: true,
        configurable: true,
        get: function () {
            return estoque;
        },
        set: function (valor) {
            console.log(valor);
        }
    });
};

// const pro1 = new Produto('caneca', 1.90, 9);
// console.log(pro1);
// pro1.estoque = 'Novo valor...'
// console.log(pro1.estoque);

// Getter & Setter
function criarProduto(nome){
    return {
        get nome(){
            return nome;
        },
        set nome(valor){
            nome = valor;
        }
    };
}
const pro2 = criarProduto('calção');
pro2.nome = 'Bingoooo'
console.log(pro2.nome);