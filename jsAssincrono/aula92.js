document.addEventListener('click', e => {
    const el = e.target;
    const tag = el.tagName.toLowerCase()

    if(tag === 'a'){
        e.preventDefault();
        carregaPag(el)
    }
})

async function carregaPag(el) {
    try {
        const href = el.getAttribute('href');
        const resp = await fetch(href);

        if(resp.status !== 200) throw new Error('ERRO 404!');

        const html = await resp.text();
        carregaResult(html);
    } catch (err) {
        console.log(err);
    };
};

function carregaResult(res) {
    const result = document.querySelector('.result');
    result.innerHTML = res;
}
