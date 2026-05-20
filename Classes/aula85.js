// Métodos dee instância e estático
class ControleRemoto {
    constructor(tv) {
        this.tv = tv;
        this.volume = 0;
    }
    // Métodos de Instâncias
    aumentarVolume() {
        this.volume += 3;
    }
    diminuirVolume() {
        this.volume -= 3;
    }
    // Método Estático
    static trocarCanal() {
        console.log('Canal trocado.');
    }
}
// Herânça com class
class NovoCanal extends ControleRemoto {
    constructor(tv, canal) {
        super(tv);
        this.canal = canal;
    }
}
// Instâncias
const c1 = new NovoCanal('SmartTV', 'pipoca');
c1.aumentarVolume();
c1.aumentarVolume();
c1.diminuirVolume();
c1.aumentarVolume();
c1.aumentarVolume();
c1.aumentarVolume();
console.log(c1);
ControleRemoto.trocarCanal();
