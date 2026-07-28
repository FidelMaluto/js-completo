// Função Recursiva
function recursiva(max) {
    console.log(max);
    if (max >= 1000) return;
    max++;
    recursiva(max);
}

recursiva(0);

for(let i = 1; i <= 1000; i++ ) {
    console.log(i);
}
