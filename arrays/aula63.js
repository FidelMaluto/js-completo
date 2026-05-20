// Método Splice();
const nomes = ['Fidel', 'Deby', 'Specter', 'Shelby'];

// const removidos = nomes.splice(0, 2, 'Maluto', 'Domingos');
// console.log(`Nomes: `, nomes, `Removidos: `, removidos);

// Splice como Pop() -- removendo o ultimo elemento do array
//  const removido = nomes.splice(-1, 1);
//  console.log('// POP com Splice');
//  console.log(nomes, removido);

// // Splice como Shift() -- removendo o primeiro elemento do array
//  const removido1 = nomes.splice(0, 1);
//  console.log('// SHIFT com Splice');
//  console.log(nomes, removido1);

// Splice como Unshift() -- adicionando elemento no array
// console.log('// UNSHIFT com Splice')
// nomes.splice(4, 0, 'Miguelito');
// console.log(nomes)

// Splice como Push() -- adicionando um elemento no array
nomes.splice(2, 0, 'Dom');
console.log(nomes);