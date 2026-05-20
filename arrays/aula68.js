// Filter, Map e Reduce
// Retorna a soma do dobro de todo os pares
// --> Filtrar os pares
// --> Dobrar os valores
// --> Reduzir (Soma tudo)

// Forma longa!!!
const numeros = [5, 50, 9, 80, 10, 1, 20, 33, 77, 45, 40];
// const numPares = numeros.filter(valor => valor % 2 === 0);
// const dobraNumPares = numPares.map(valor => valor * 2);
// const somaDobraNumPares = dobraNumPares.reduce(function(acumulador, valor){
//     acumulador += valor;
//     return acumulador;
// }, 0);
// console.log('Números Pares: ', numPares);
// console.log('Dobro dos Números pares: ',dobraNumPares);
// console.log('Soma do dobro dos números pares: ', somaDobraNumPares);

// Forma curta!!!
const somaDobraNumPares = numeros.filter(valor => valor % 2 === 0)
    .map(valor => valor * 2).reduce((acumulador, valor) => {
        acumulador += valor; return acumulador
    });
console.log(somaDobraNumPares);