const produto = { nome: 'caneca', preco: 189 };
// const novoPro = { ...produto, material: 'porcelana' };
const novoPro = Object.assign({}, produto, {material: 'porcelana'});
console.log(Object.values(produto));
console.log(Object.entries(produto));

for(let [chave, valor] of Object.entries(produto)){
    console.log(chave, valor);
}
// Object.defineProperty(produto, 'preco', {
//     writable: false,
//     configurable: false,
//     value: 'novo valor'
// });

// produto.preco = 1.22;
// delete produto.nome;
// console.log(produto);
// console.log(Object.getOwnPropertyDescriptor(produto, 'preco'));