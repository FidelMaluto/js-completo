// Polimorfismo
function Conta(agencia, conta, saldo){
    this.agencia = agencia;
    this.conta = conta;
    this.saldo = saldo;
};

Conta.prototype.sacar = function(valor){
    if(this.saldo < valor){
        console.log(`Saldo insuficiente: ${this.saldo.toFixed(2)}`)
        return;
    }

    this.saldo -= valor;
    this.verSaldo();
};

Conta.prototype.depositar = function(valor){
    this.saldo += valor;
    this.verSaldo();
};

Conta.prototype.verSaldo = function(){
    console.log(`Agência/conta ${this.agencia}/${this.conta} | Saldo: ${this.saldo.toFixed(2)}`);
};

// Conta Corrente
function ContaCorrente(agencia, conta, saldo, limite){
    Conta.call(this, agencia, conta, saldo);
    this.limite = limite;
}
// Fazendo o link da função Conta com a ContaCorrente
ContaCorrente.prototype = Object.create(Conta.prototype);
ContaCorrente.constructor = ContaCorrente;

ContaCorrente.prototype.sacar = function(valor){
    if(valor > (this.saldo + this.limite)){
        console.log(`Saldo insuficiente: ${this.saldo}`);
        return;
    };

    this.saldo -= valor;
    this.verSaldo();
};
// Conta Poupança
function ContaPoupanca(agencia, conta, saldo){
    Conta.call(this, agencia, conta, saldo);
};

ContaPoupanca.prototype = Object.create(Conta.prototype);
ContaPoupanca.constructor = ContaPoupanca;

const conta1 = new ContaCorrente('BAI', 9870, 15, 100);
conta1.depositar(12);
conta1.sacar(100);

console.log();

const conta2 = new ContaPoupanca('BAI', 9870, 15);
conta2.depositar(12);
conta2.sacar(100);
