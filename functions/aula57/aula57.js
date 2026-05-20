function createCalculator() {
    return {
        display: document.querySelector('.display'),
        // apresenta os elementos clicados
        start() {
            this.clickBotton();
            this.pressEnter();
        },

        // Função pra usar o enter como = .
        pressEnter() {
            this.display.addEventListener('keyup', e => {
                if (e.keyCode === 13) {// KeyCode = 13 é o Enter!!!
                    this.realizeCount();
                }
            })
        },
        // Função Eval()--- perigosa se não for bem implementada
        realizeCount() {
            let conta = this.display.value;

            try {
                conta = eval(conta);

                if (!conta) {
                    alert('Conta Inválida!');
                    return;
                }

                this.display.value = String(conta)
            } catch (err) {
                alert('Conta Inválida!');
                return;
            }
        },
        // apaga todos os elementos clicados
        clearAll() {
            this.display.value = '';
        },
        // apaga apenas um elemento
        clearOne() {
            this.display.value = this.display.value.slice(0, -1);
        },
        // validando os clicks
        clickBotton() {
            document.addEventListener('click', e => {
                const element = e.target;

                if (element.classList.contains('btn-num')) {
                    this.bottonDisplay(element.innerText);
                }
                if (element.classList.contains('btn-clear')) {
                    this.clearAll();
                }
                if (element.classList.contains('btn-del')) {
                    this.clearOne();
                }
                if (element.classList.contains('btn-eq')) {
                    this.realizeCount();
                }
            });
        },

        bottonDisplay(valor) {
            this.display.value += valor;
        }
    }
}

const calculator = createCalculator();
calculator.start();
