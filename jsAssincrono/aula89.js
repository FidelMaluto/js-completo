function rand(max, min) {
    min *= 1000;
    max *= 1000;
    return Math.floor(Math.random() * (max - min) + min);
}

function esperAi(msg, tempo) {
    return new Promise((resolve, reject) => {
        if (typeof msg !== 'string') {
            return reject('Caí no ERRO');
        }

        setTimeout(() => {
            resolve(msg.toUpperCase() + ' Passei na promise');
            return;
        }, tempo)
    })
}

function baixaPagina() {
    const emCache = true;

    if (emCache) {
        return Promise.reject('Página em cache');
    } else {
        return esperAi('Baixei a página', 3000)
    }
}

baixaPagina()
    .then(dados => {
        console.log(dados);
    })
    .catch(e => console.log(e));

// const promises = [
//     // 'Primeiro valor',
//     esperAi('Promise 1', rand(1, 3)),
//     esperAi('Promise 2', rand(1, 3)),
//     esperAi('Promise 3', rand(1, 3)),
//     // esperAi(3000, 1000),
//     // 'Outro valor'
// ];
// // Promis.all(), Promise.race(), Promise.rosolve() e Promise.reject()
// Promise.race(promises)
//     .then(function (valor) {
//         console.log(valor);
//     })
//     .catch(function (erro) {
//         console.log(erro);
//     });
