// Promises
function rand(max, min) {
    max *= 1000;
    min *= 1000;
    return Math.floor(Math.random() * (max - min) + min);
}
rand();
function esperaAi(message, tempo) {
    return new Promise((resolve, reject) => {
        if(typeof message !== 'string') reject(new Error, 'BAD VALUE');
        setTimeout(() => {
            resolve(message);
        }, tempo);
    });
};

esperaAi('Conectando com o BD.', rand(1, 3))
.then(resp =>{
    console.log(resp);
    return esperaAi('Boscando dados no BD.', rand(1, 3));
})
.then(resp =>{
    console.log(resp);
    return esperaAi('Tratando os dados da BD.', rand(1, 3));
})
.then(resp => {
    console.log(resp);
})
.then(() =>{
    console.log('Exibindo os dados na tela.')
})
.catch(error => {
    console.log('ERRO: ', error)
});