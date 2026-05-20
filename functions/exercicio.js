// Conversão de functions (função fábrica para função construtora)
function CreateCalculator() {
    this.display = document.querySelector('.display');
    // Função inicia tudo
    this.start = () => {
        this.clickBotton();
        this.pressEnter();
    };
    // Função do botão enter
    this.pressEnter = () =>{
        this.display.addEventListener('keyup', e => {
            if (e.keyCode === 13) {// KeyCode = 13 é o Enter!!!
                this.realizeCount();
            }
        });
    };
    // Função Realizadora de todo o cálculo
    this.realizeCount = () =>{
        let conta = this.display.value;

        try {
            conta = eval(conta);

            if(!conta){
                alert('Conta Inválida!');
                return;
            } 

            this.display.value = String(conta);
        } catch (err) {
            alert('Conta Inválida!');
            return;
        }
    };
    // Função apaga todos os dados no input
    this.clearAll = () =>{
        this.display.value = '';
    };
    // Função apaga um dado no input
    this.clearOne = () =>{
        this.display.value = this.display.value.slice(0, -1);
    };
    // Função valida click
    this.bottonDisplay = (valor) =>{
        this.display.value += valor;
        this.display.focus();
    };
    // Função apresentadora
    this.clickBotton = () =>{
        document.addEventListener('click', e =>{
            const el = e.target;

            if(el.classList.contains('btn-num')){
                this.bottonDisplay(el.innerText);
            }

            if(el.classList.contains('btn-clear')){
                this.clearAll()
            }

            if(el.classList.contains('btn-del')){
                this.clearOne();
            }

            if(el.classList.contains('btn-eq')){
                this.realizeCount();
            }
        })
    };
}

const calculator = new CreateCalculator();
calculator.start();
