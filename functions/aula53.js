// CLOSURES
function retornaFuncao(nome){
    return function(){
        return nome;
    };
}

const funcao = retornaFuncao('Domingos');
const funcao1 = retornaFuncao('Maluto');
console.dir(funcao);
console.dir(funcao1);

console.log(funcao(), funcao1());
