let todosPuffs = []

async function carregarPuffs() {
    const response = await fetch('puffs.json')
    todosPuffs = await response.json()
    console.log(todosPuffs)
    const filtrado = filtroPuffs(todosPuffs)
    renderizarPuffs(filtrado)
}

function filtroPuffs(puffs) {
    const select = document.querySelector('select')
    if (select.value === "") {
        return puffs
    }
    return puffs.filter((puff) => puff.categoria === select.value)
}

function renderizarPuffs(puffs) {
    const catalogo = document.querySelector('.catalogo')

    const html = puffs.map((puff) => `
        <div class="product-card" data-categoria="${puff.categoria}">
            <img src="${puff.img}" alt="${puff.nome}">
            <h3>${puff.nome}</h3>
            <p class="price">R$ ${puff.preco}</p>
            <button>Adicionar ao carrinho</button>
        </div>
    `).join('')

    catalogo.innerHTML = html
}

carregarPuffs()
const select = document.querySelector('select')
select.addEventListener('change', () => {
    const filtrado = filtroPuffs(todosPuffs)
    renderizarPuffs(filtrado)
})