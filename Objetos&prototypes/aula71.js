// defineProperty - defineProperties
function Produto(nome, preco, estoque){
    // defineProperties
    Object.defineProperties(this, {
        nome: {
            enumerable: true,
            value: nome,
            writable: true,
            configurable: true
        },
        preco: {
            enumerable: true,
            value: preco,
            writable: true,
            configurable: true
        }
    });
    
    // difineProperty
    Object.defineProperty(this, 'estoque', {
        enumerable: true,
        value: estoque,
        writable: true,
        configurable: true
    });
};
const pro1 = new Produto('Sapato', 21.90, 2);
console.log(pro1);