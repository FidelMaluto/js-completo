// MAP --> Sempre retorna os mesmo número do array.
const numeros = [2, 4, 6, 8, 1, 3, 5, 7, 9];

const dobraNumeros = numeros.map(valor => valor * 2);
console.log(dobraNumeros);

const pessoas = [
    { nome: 'Maria', idade: 12 },
    { nome: 'Fidel', idade: 15 },
    { nome: 'Domingos', idade: 25 },
    { nome: 'Maluto', idade: 10 },
    { nome: 'Deby', idade: 50 }
];

// Reortna os nomes numa string ou fora do objeto
const apenasNome = pessoas.map(obj => obj.nome);
// Remova apenas a chave "nome" do objeto
const objIdade = pessoas.map(obj => ({ idade: obj.idade }));
// Adiciona uma chave "id" em cada objeto
const addId = pessoas.map((obj, indece) => {
    const newObj = { ...obj };
    newObj.id = indece;
    return newObj;
});
// console.log(apenasNome);
// console.log(objIdade);
console.log(pessoas);
console.log(addId);
