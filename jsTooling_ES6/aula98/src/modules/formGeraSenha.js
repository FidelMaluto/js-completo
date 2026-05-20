import geraSenha from "./geradores.js";

const senhaGerada = document.querySelector('.senhaGerada');
const qtdCaracteres = document.querySelector('.qtd-caracteres');
const chkMaiu = document.querySelector('.chk-maiuscula');
const chkMinu = document.querySelector('.chk-minuscla');
const chkNum = document.querySelector('.chk-numeros');
const chkSim = document.querySelector('.chk-simbolos');
const gerarSenha = document.querySelector('.gera-senha');

export default () => {
    gerarSenha.addEventListener('click', () => {
        senhaGerada.innerHTML = gera();
    });
}

function gera() {
    const senha = geraSenha(
        qtdCaracteres.value,
        chkMaiu.checked,
        chkMinu.checked,
        chkNum.checked,
        chkSim.checked
    )

    return senha || 'Nada selecionado!';
}