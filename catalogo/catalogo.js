let todosPuffs = []

async function carregarPuffs() {
    const response = await fetch('puffs.json')
    todosPuffs = await response.json()
    const filtrado = filtroPuffs(todosPuffs)
    renderizarPuffs(filtrado)
}

function filtroPuffs(puffs) {
    const select = document.querySelector('select')
    const input = document.querySelector('input[type="text"]')
    const ordem = document.querySelector('.select-ordem')
    const termoBusca = input.value.toLowerCase()

        let resultado = puffs.filter((puff) => {
        const categoriaOk = select.value === "" || puff.categoria === select.value
        const nomeOk = puff.nome.toLowerCase().includes(termoBusca)
        return categoriaOk && nomeOk
    })

    if (ordem.value === "menor") {
        resultado.sort((a, b) => a.preco - b.preco)
    } else if (ordem.value === "maior") {
        resultado.sort((a, b) => b.preco - a.preco)
    }
    
    return resultado
}

function renderizarPuffs(puffs) {
    const catalogo = document.querySelector('.catalogo');
    
    if (puffs.length === 0) {
        catalogo.innerHTML = '<p class="sem-resultado">Nenhum puff encontrado 😢</p>';
        return;
    }
    const html = puffs.map((puff) => `
        <div class="product-card" data-categoria="${puff.categoria}">
            <img src="${puff.img}" alt="${puff.nome}">
            <h3>${puff.nome}</h3>
            <p class="price">R$ ${puff.preco.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
            <button onclick="adicionarAoCarrinho(${puff.id}, '${puff.nome}', ${puff.preco}, '${puff.img}')">
                Adicionar ao carrinho
            </button>
        </div>
    `).join('');

    catalogo.innerHTML = html;
}

carregarPuffs()

const select = document.querySelector('select')
select.addEventListener('change', () => {
    const filtrado = filtroPuffs(todosPuffs)
    renderizarPuffs(filtrado)
})

const input = document.querySelector('input[type="text"]')
input.addEventListener('input', () => {
    const filtrado = filtroPuffs(todosPuffs)
    renderizarPuffs(filtrado)
})

const ordem = document.querySelector('.select-ordem')
ordem.addEventListener('change', () => {
    const filtrado = filtroPuffs(todosPuffs)
    renderizarPuffs(filtrado)
})

function adicionarAoCarrinho(id, nome, preco, img) {
    let carrinho = JSON.parse(localStorage.getItem('cart_items')) || [];

    const produtoExistente = carrinho.find(item => item.id === id);

    if (produtoExistente) {
        produtoExistente.qtd += 1;
    } else {
        carrinho.push({
            id: id,
            nome: nome,
            preco: preco,
            img: img,
            qtd: 1
        });
    }

    localStorage.setItem('cart_items', JSON.stringify(carrinho));

    alert(`${nome} foi adicionado ao carrinho!`);
}