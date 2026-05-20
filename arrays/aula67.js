// Reduce --> Reduz o array em um único elemento
// const numeros = [12, 30, 40, 23, 50, 62, 78, 90];
// const total = numeros.reduce(function(acumulador, valor, indece, array) {
//     acumulador += valor;
//     return acumulador;
// }, 0);
// console.log(total);

// Rotornando um array com num pares[Filter]
// const numeros = [12, 30, 40, 23, 50, 62, 78, 90];
// const numPares = numeros.reduce(function(acumulador, valor,){
//     if(valor % 2 === 0) acumulador.push(valor);
//     return acumulador;
// }, []);

// console.log(numPares);

// Retornando o array com o dobro dos elementos (Map)
// const numeros = [12, 30, 40, 23, 50, 62, 78, 90];
// const dobroNum = numeros.reduce(function(acumulador, valor) {
//     acumulador.push(valor * 2);
//     return acumulador;
// }, []);

// console.log(dobroNum);

// Somando só os num pares
const numeros = [12, 30, 40, 23, 50, 62, 78, 90];
const somaDobroNum = numeros.reduce(function (acumulador, valor) {
    if(valor % 2 !== 0){
        acumulador += valor;
    }
    return acumulador;
}, 0);

// console.log(somaDobroNum);

// Retornando a pessoa mais velhas
const pessoas = [
    { nome: 'Maria', idade: 12 },
    { nome: 'Fidel', idade: 15 },
    { nome: 'Domingos', idade: 25 },
    { nome: 'Maluto', idade: 10 },
    { nome: 'Debya', idade: 50 }
];

const pesMaisVelha = pessoas.reduce(function(acumulador, valor){
    if(acumulador.idade > valor.idade) return acumulador;
    return valor;
});

console.log(pesMaisVelha);
