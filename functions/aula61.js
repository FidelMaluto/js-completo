// Funções geradoras
function* geradora() {
    // código qualquer...
    yield 'valor 1';
    yield 'valor 2';
    yield 'valor 3';
}

const g1 = geradora();
console.log(g1.next().value)
console.log(g1.next().value)
console.log(g1.next().value)
console.log(g1.next())

// Delegar tarefa de geradora pra geradora
function* geradora1(){
    yield 0;
    yield 1;
    yield 2;
}

function* geradora2(){
    yield* geradora1();
    yield 3;
    yield 4;
    yield 5;
}
const g2 = geradora2();
for(valor of g2) {
    console.log(valor);
}

function* geradora3(){
    yield function() {
        console.log('Vim do Yield 1');
    }
    yield function() {
        console.log('Vim do Yield 2');
    }
}

const g3 = geradora3();
const fun = g3.next().value;
const fun1 = g3.next().value;

fun();
fun1();

function* geradora4(){
    let i = 0;

    while(true){
        yield i;
        i++;
    }
}
const g4 = geradora4();
console.log(g4.next().value);
