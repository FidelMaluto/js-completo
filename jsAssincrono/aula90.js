// ASYNC & AWAIT
function rand(max = 0, min = 3){
    max *= 1000;
    min *= 1000;

    return Math.floor(Math.random() * (max - min) + min);
};

function esperAi(msg, tempo){
    return new Promise((resolve, reject) => {
        if(typeof msg !== 'string'){
            return reject('CAÍ NO ERRO')
        }

        setTimeout(() =>{
            resolve(msg.toUpperCase() + ' Passei na promise');
            return;
        }, tempo);
    })
}

async function execute() {
    try{
        const fase1 = esperAi('Fase 1', 1000);
        console.log(fase1);

        setTimeout(function(){
            console.log('Essa promise estava pendente:', fase1);
        }, 1000)
        
        const fase2 = await esperAi('Fase 2', rand());
        console.log(fase2);
    
        const fase3 = await esperAi('Fase 3', rand());
        console.log(fase3);
    
        console.log('Terminamos na fase: ', fase3)
    } catch(err){
        console.log(err);
    }

}

execute();
