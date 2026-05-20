// Estrutura de dados Map!!!
const pessoas = [
    { id: 3, nome: 'Fidel' },
    { id: 2, nome: 'FiDomingos' },
    { id: 1, nome: 'Maluto' }
];

const novaPessoa = new Map();
for (const pessoa of pessoas) {
    const { id } = pessoa;
    novaPessoa[id] = {...pessoa};
};
// Mantendo a ordem de inserção!
const novaPessoa1 = new Map();
for (const pessoa of pessoas){
    const {id} = pessoa;
    novaPessoa1.set(id, {...pessoa});
}

// console.log(novaPessoa);
// console.log('// Mantendo a ordem de origem dos dados!')
console.log(novaPessoa1);
