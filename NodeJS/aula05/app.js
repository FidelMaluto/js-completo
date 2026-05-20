const path = require('path');
const caminhoArquivo = path.resolve(__dirname, 'test.json');
const escreve = require('./modules/escrever');
const ler = require('./modules/ler');

// const pessoas = [
//     { nome: 'Fidel' },
//     { nome: 'Domingos' },
//     { nome: 'Maluto' }
// ];

// const json = JSON.stringify(pessoas, '', 2);
// escreve(caminhoArquivo, json);
// console.log('Criado!');

async function lerArquivo(caminho) {
    const dados = await ler(caminho);
    renderizaDados(dados);
}

function renderizaDados(dados) {
    dados = JSON.parse(dados);

    for(let dado of dados){
        console.log(dado.nome);
    }
}

lerArquivo(caminhoArquivo);
