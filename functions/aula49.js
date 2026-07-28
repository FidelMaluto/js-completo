// Funções
falaOI();
function falaOI() {
    console.log('Oie');
}

//First-class Objects (Objetos de Primeira Classe)
//Function Expression
const dado = function () {
    console.log('Sou um dado.');
}

function executaFuncao(funcao) {
    console.log('executando essa função: ')
    funcao();
}
executaFuncao(dado);

// Arrow Function
const funcaoArrow = () => {
    console.log('Arrow Function...');
}

funcaoArrow();

// Function dentro do Object
const obj = {
    falar: function () {
        console.log('Estou falando...');
    }
};

obj.falar();
