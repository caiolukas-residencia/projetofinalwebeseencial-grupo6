document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('checkout-items-list');
    const subtotalElement = document.getElementById('checkout-subtotal');
    const totalElement = document.getElementById('checkout-total');
    const pixDiscountRow = document.getElementById('pix-discount-row');
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    const btnFinish = document.getElementById('btn-finish');
    const pixInfoContainer = document.getElementById('pix-info-container');
    const cardFormContainer = document.getElementById('card-form-container');
    const cardInputs = cardFormContainer.querySelectorAll('input');


    function getCartData() {
        const data = localStorage.getItem('cart_items');
        return data ? JSON.parse(data) : [];
    }

    function renderCheckoutSummary() {
        const items = getCartData();
        if (!listContainer) return;

        listContainer.innerHTML = '';
        let subtotal = 0;

        if (items.length === 0) {
            listContainer.innerHTML = '<p class="text-center py-4">Seu carrinho está vazio.</p>';
            updateDisplay(0);
            return;
        }

        items.forEach((item, index) => {
            const itemTotal = item.preco * item.qtd;
            subtotal += itemTotal;

            const itemHTML = `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.nome}" class="cart-item-img">
                    <div class="item-info">
                        <p class="item-name">${item.nome}</p>
                        <div class="quantity-control">
                            <button class="btn-qty" onclick="changeCheckoutQty(${index}, -1)"><i class="fas fa-minus"></i></button>
                            <span class="qty-val">${item.qtd}</span>
                            <button class="btn-qty" onclick="changeCheckoutQty(${index}, 1)"><i class="fas fa-plus"></i></button>
                        </div>
                    </div>
                    <span class="item-price">R$ ${itemTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
            `;
            listContainer.innerHTML += itemHTML;
        });

        updateDisplay(subtotal);
    }

    function updateDisplay(subtotal) {
        let discount = 0;
        const isPix = paymentOptions[1] && paymentOptions[1].checked;

        if (isPix && subtotal > 0) {
            discount = subtotal * 0.05;
            pixDiscountRow.style.display = 'flex';
            pixDiscountRow.querySelector('span:last-child').innerText = `- R$ ${discount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
        } else if (pixDiscountRow) {
            pixDiscountRow.style.display = 'none';
        }

        const total = subtotal - discount;
        if (subtotalElement) subtotalElement.innerText = `R$ ${subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
        if (totalElement) totalElement.innerText = `R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    }

    window.changeCheckoutQty = (index, delta) => {
        let items = getCartData();
        items[index].qtd += delta;

        if (items[index].qtd < 1) {
            items.splice(index, 1);
        }

        localStorage.setItem('cart_items', JSON.stringify(items));
        renderCheckoutSummary();
    };

    paymentOptions.forEach(opt => {
        opt.addEventListener('change', () => {
            if (opt.value === 'pix') {
                pixInfoContainer.style.display = 'block';
                cardFormContainer.style.display = 'none';
                cardInputs.forEach(input => input.removeAttribute('required'));
            } else {
                pixInfoContainer.style.display = 'none';
                cardFormContainer.style.display = 'block';
                cardInputs.forEach(input => input.setAttribute('required', ''));
            }
            
            const items = getCartData();
            const subtotal = items.reduce((acc, item) => acc + (item.preco * item.qtd), 0);
            updateDisplay(subtotal);
        });
    });

    window.copyPix = () => {
        const chave = "d612b8af-cf29-43b5-b571-3f69f09b60b3";
        navigator.clipboard.writeText(chave).then(() => {
            alert("Chave Pix copiada com sucesso!");
        });
    };

    btnFinish.addEventListener('click', async (e) => {
        e.preventDefault();

        try {
            const requiredInputs = document.querySelectorAll('input[required]');
            let hasError = false;

            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    input.style.border = "1px solid var(--accent-pink)";
                    hasError = true;
                } else {
                    input.style.border = "1px solid var(--glass-border)";
                }
            });

            if (hasError) {
                throw new Error("VALIDATION_ERROR");
            }

            const items = getCartData();
            if (items.length === 0) {
                throw new Error("EMPTY_CART");
            }

            btnFinish.disabled = true;
            btnFinish.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Finalizando...';

            await new Promise(resolve => setTimeout(resolve, 2000));

            alert("✨ Compra finalizada com sucesso! Verifique seu e-mail.");
            localStorage.removeItem('cart_items');
            window.location.href = "../home/home.html";

        } catch (error) {
            btnFinish.disabled = false;
            btnFinish.innerHTML = 'Confirmar Compra';

            if (error.message === "VALIDATION_ERROR") {
                alert("Por favor, preencha todos os campos obrigatórios em destaque.");
            } else if (error.message === "EMPTY_CART") {
                alert("Seu carrinho está vazio! Adicione produtos antes de finalizar.");
            } else {
                console.error("Erro crítico:", error);
                alert("Ocorreu um erro inesperado. Tente novamente mais tarde.");
            }
        }
    });

    renderCheckoutSummary();
});