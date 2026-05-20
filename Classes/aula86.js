// EXRCÍCIO validando CPF com class
class ValidaCPF {
    constructor(cpfEnviado) {
        Object.defineProperty(this, 'cpfLimpo', {
            writable: false,
            enumerable: true,
            configurable: false,
            value: cpfEnviado.replace(/\D+/g, '')
        });
    }

    sequencia() {
        return this.cpfLimpo.charAt(0).repeat(11) === this.cpfLimpo;
    }

    criarCpf() {
        const cpfSemDigitos = this.cpfLimpo.slice(0, -2);
        const digito1 = ValidaCPF.criaDigito(cpfSemDigitos);
        const digito2 = ValidaCPF.criaDigito(cpfSemDigitos + digito1);
        this.novoCpf = cpfSemDigitos + digito1 + digito2;
    }

    static criaDigito(cpfSemDigitos) {
        let total = 0;
        let regressivo = cpfSemDigitos.length + 1;

        for (let stringNumerica of cpfSemDigitos) {
            total += regressivo * Number(stringNumerica);
            regressivo--;
        }

        const digito = 11 - (total % 11);
        return digito <= 9 ? String(digito) : '0';
    }
    
    valida() {
        if (!this.cpfLimpo) return false;
        if (typeof this.cpfLimpo !== 'string') return false;
        if (this.cpfLimpo.length !== 11) return false;
        if (this.sequencia()) return false;
        this.criarCpf();
        // return 'Estou aqui!';

        return this.novoCpf = this.cpfLimpo;
    }

}

// const validaCpf = new ValidaCPF('070.987.720-03');
// console.log(validaCpf.valida());

// if(validaCpf.valida()){
//     console.log('CPF válido.');
// } else {
//     console.log('CPF inválido!')
// }
