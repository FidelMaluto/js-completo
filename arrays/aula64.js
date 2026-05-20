// CONCATENANDO ARRAYS
const a1 = ['Fidel'];
const a2 = ['Maluto'];
const a3 = [...a1, 'Domingos', ...a2];
const a4 = a1.concat('Domingos', a2);

console.log(a3);
console.log(a4);
console.log(a3.join(' '));