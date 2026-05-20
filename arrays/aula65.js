// Filter --> Sempre vai retornar um array, com a mesma quantidade de elementos ou menos
const num = [1, 2, 3, 4, 50, 60, 70, 80, 90];

// function calbackFilter(valor){
//     return valor > 10;
// }

//  const numFiltrados = num.filter(valor => valor < 10);
//  console.log(numFiltrados);

const pessoas = [
    {nome: 'Luiz', idade: 62},
    {nome: 'Maria', idade: 23},
    {nome: 'Eduardo', idade: 55},
    {nome: 'Letícia', idade: 19},
    {nome: 'Rosana', idade: 32},
    {nome: 'Wallace', idade: 47}
];

const pessoaNomeGrande = pessoas.filter(obj => obj.nome.length >= 5);
const idadeMaisDeCinquenta = pessoas.filter(obj => obj.idade > 50);
const nomeTerminaComA = pessoas.filter(obj => obj.nome.toLowerCase().endsWith('a'));

console.log('Nomes com + de 5 letras: ', pessoaNomeGrande);
console.log('Idades > de 50: ', idadeMaisDeCinquenta);
console.log('Nomes que terminam com "a": ', nomeTerminaComA);
