// todas as functions têm argumentos que sustentam todos os dados envuados
// function funcao(a, b, c){
//     let total = 0;
//     for(let argumento of arguments)
//     total += argumento;

//     console.log(total, a, b, c);
// }
// funcao(1, 2 , 3);

// function funcao(a, b = 0, c){
//     // b = b || 0; forma antiga de resolver
//     console.log(a + b + c);
// } 
// funcao(1, undefined, 20);

// Desestruturação de objects
function funcao([nome, sobrenome, idade]){
    console.log(nome, sobrenome, idade);
}

funcao(['Lweji', 'Deby', 15]);

// const conta = function(operador, acumulador, ...numeros){
//     for(let numero of numeros){
//         if(operador === '+') acumulador += numero;
//         if(operador === '-') acumulador -= numero;
//         if(operador === '*') acumulador *= numero;
//         if(operador === '/') acumulador /= numero;
//     }

//     console.log(acumulador);
// }
// conta('/', 1, 10, 10, 10, 10)

const conta = (...args) =>{
    console.log(args);
};
conta('+', 1, 2, 3, 4)
