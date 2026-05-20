// FETCH API & AXIOS (JSON)
// fetch('pessoas.json')
// .then(respo => respo.json())
// .then(json => carregaEleNaPag(json));

axios('pessoas.json')
.then(resposta => carregaEleNaPag(resposta.data));

function carregaEleNaPag(json) {
    const table = document.createElement('table');
    
    for(let pessoa of json) {
        const tr = document.createElement('tr');
        
        let td = document.createElement('td');
        td.innerHTML = pessoa.nome;
        tr.appendChild(td);
        
        td = document.createElement('td');
        td.innerHTML = pessoa.idade;
        tr.appendChild(td);

        td = document.createElement('td');
        td.innerHTML = pessoa.salario;
        tr.appendChild(td);

        table.appendChild(tr);
    }

    const result = document.querySelector('.result');
    result.appendChild(table);
}
