document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');

    // 1. FUNÇÃO PARA CARREGAR DADOS DO LOCALSTORAGE
    function getCartData() {
        const data = localStorage.getItem('cart_items');
        return data ? JSON.parse(data) : [
            // Dados iniciais de exemplo caso o carrinho esteja vazio no primeiro acesso
            { id: 1, nome: "Puff Obsidian Gold", preco: 1250.00, qtd: 1, img: "https://via.placeholder.com/80" }
        ];
    }

    // 2. FUNÇÃO PARA SALVAR NO LOCALSTORAGE
    function saveCartData(items) {
        localStorage.setItem('cart_items', JSON.stringify(items));
        renderCart();
    }

    // 3. FUNÇÃO PARA RENDERIZAR O HTML
    function renderCart() {
        const items = getCartData();
        cartItemsContainer.innerHTML = '';
        let totalCarrinho = 0;

        if (items.length === 0) {
            cartItemsContainer.innerHTML = '<tr><td colspan="5" class="text-center py-5">Seu carrinho está vazio.</td></tr>';
            subtotalElement.innerText = "R$ 0,00";
            totalElement.innerText = "R$ 0,00";
            return;
        }

        items.forEach((item, index) => {
            const subtotalItem = item.preco * item.qtd;
            totalCarrinho += subtotalItem;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${item.img}" class="cart-item-img me-3" alt="${item.nome}" style="width: 80px; border-radius: 8px;">
                        <div>
                            <p class="mb-0 fw-bold">${item.nome}</p>
                            <small class="text-secondary">Personalizado</small>
                        </div>
                    </div>
                </td>
                <td>R$ ${item.preco.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
                <td>
                    <div class="quantity-control">
                        <button class="btn-qty" onclick="changeQty(${index}, -1)"><i class="fas fa-minus"></i></button>
                        <span>${item.qtd}</span>
                        <button class="btn-qty" onclick="changeQty(${index}, 1)"><i class="fas fa-plus"></i></button>
                    </div>
                </td>
                <td>R$ ${subtotalItem.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
                <td>
                    <button class="btn text-danger" onclick="removeItem(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            cartItemsContainer.appendChild(row);
        });

        subtotalElement.innerText = `R$ ${totalCarrinho.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
        totalElement.innerText = `R$ ${totalCarrinho.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
    }

    // 4. FUNÇÕES GLOBAIS PARA OS BOTÕES (Acessíveis via onclick no HTML gerado)
    window.changeQty = (index, delta) => {
        let items = getCartData();
        items[index].qtd += delta;

        if (items[index].qtd < 1) {
            removeItem(index);
        } else {
            saveCartData(items);
        }
    };

    window.removeItem = (index) => {
        let items = getCartData();
        items.splice(index, 1);
        saveCartData(items);
    };

    // Inicializa a tela
    renderCart();
});