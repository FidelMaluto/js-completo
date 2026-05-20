// Heranças com classes{}
class DispositivoElectro {
    constructor(nome) {
        this.nome = nome;
        this.ligado = false;
    }

    ligar() {
        if (this.ligado) {
            console.log(this.nome + ' Já ligado!');
            return;
        }
        this.ligado = true;
    }

    desligar() {
        if (!this.ligado) {
            console.log(this.nome + ' Já desligado!');
            return;
        }
        this.ligado = false;
    }
}

// Herdando os elementos da class Disposit... Para a nova class Smartphone
class Smartphone extends DispositivoElectro{
    constructor (nome, cor, modelo){
        super(nome);
        this.cor = cor;
        this.modelo = modelo;
    }
}

class DeviceComprados extends Smartphone {
    constructor (nome, cor, modelo, preco){
        super(nome, cor, modelo, preco);
        this.preco = preco;
    }
}

class PhonesWiriless extends DispositivoElectro{
    constructor(nome, auriculares){
        super(nome);
        this.auriculares = auriculares;
    }
    
    ligar(){
        console.log('Você alterou o método ligar.!');
    }
}

const ph1 = new PhonesWiriless('Samsung', 'Azul escuro', 'SS ultra 22', 1234);
ph1.ligar();
console.log(ph1);
