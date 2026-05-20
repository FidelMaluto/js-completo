import GeraCPF from './modules/GeraCPF.js';
import './assets/css/style.css';

// Função que se auto-inicia
(function() {
    const gera = new GeraCPF();
    const cpfGerado = document.querySelector('.cpf-gerado');
    cpfGerado.innerHTML = gera.geraNovoCPF();
})();
