// IIFE -> Immediately Invoked Function Expression.
// FUNÇÕES ANÓNIMAS
(function(idade, peso, altura){
    const sobrenome = 'Maluto';
    function criarNome(nome){
        return nome + ' ' + sobrenome;
    }

    function falaNome(){
        console.log(criarNome('Fidel'));
    }

    falaNome();
    console.log(idade, peso, altura);
})(19, 50, 1.77);
