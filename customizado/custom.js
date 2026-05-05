console.log("Script carregado com sucesso!");

// Pegando os elementos
const canvas = document.getElementById('quadroDesenho');
const ctx = canvas.getContext('2d');
const btnLimpar = document.getElementById('btnLimpar');
const formPuff = document.getElementById('formPuff');
const inputImagem = document.getElementById('imagemBase64');

// Teste para ver se o JS achou o formulário
if (formPuff) {
    console.log("Formulário encontrado! O JS está pronto para interceptar.");
} else {
    console.error("ERRO: Formulário não encontrado.");
}

// Lógica do Desenho
let desenhando = false;
ctx.lineWidth = 3;
ctx.lineCap = 'round';
ctx.strokeStyle = '#000000';
ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, canvas.width, canvas.height);

function getPosicao(evento) {
    const rect = canvas.getBoundingClientRect();
    const clientX = evento.touches ? evento.touches[0].clientX : evento.clientX;
    const clientY = evento.touches ? evento.touches[0].clientY : evento.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
}

const iniciarDesenho = (e) => { e.preventDefault(); desenhando = true; const pos = getPosicao(e); ctx.beginPath(); ctx.moveTo(pos.x, pos.y); };
const pararDesenho = () => { desenhando = false; ctx.beginPath(); };
const desenhar = (e) => { if (!desenhando) return; e.preventDefault(); const pos = getPosicao(e); ctx.lineTo(pos.x, pos.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(pos.x, pos.y); };

canvas.addEventListener('mousedown', iniciarDesenho); canvas.addEventListener('mouseup', pararDesenho); canvas.addEventListener('mousemove', desenhar); canvas.addEventListener('mouseout', pararDesenho);
canvas.addEventListener('touchstart', iniciarDesenho, { passive: false }); canvas.addEventListener('touchend', pararDesenho); canvas.addEventListener('touchmove', desenhar, { passive: false });

btnLimpar.addEventListener('click', () => { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height); });

// Lógica de Envio
formPuff.addEventListener('submit', async (e) => {
    console.log("O botão de enviar foi clicado! Interceptando...");
    e.preventDefault();

    const dataURL = canvas.toDataURL('image/png');
    const emailForm = document.getElementById('email').value;
    const detalhesForm = document.getElementById('detalhes').value;

    const dadosParaEnviar = { email: emailForm, detalhes: detalhesForm, imagem: dataURL };
    
    const btnSubmit = document.querySelector('.btn-principal');
    const textoOriginal = btnSubmit.innerText;
    
    // Pegamos as duas divs de aviso
    const divSucesso = document.getElementById('mensagemSucesso');
    const divErro = document.getElementById('mensagemErro');

    try {
        btnSubmit.innerText = "Enviando...";

        const resposta = await fetch('https://httpbin.org/post', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosParaEnviar)
        });

        if (resposta.ok) {
            // SUCESSO
            const retorno = await resposta.json();
            console.log("POST concluido. Servidor respondeu:", retorno);

            if (divSucesso) divSucesso.style.display = 'block';

            setTimeout(() => {
                formPuff.reset();
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                if (divSucesso) divSucesso.style.display = 'none';
            }, 4000);
            
        } else {
            // ERRO DA PARTE DO SERVIDOR (Ex: Erro 500 ou 400)
            console.error("Servidor retornou erro:", resposta.status);
            mostrarErro(divErro);
        }
        
    } catch (erro) {
        // ERRO DE REDE (Ex: Sem internet)
        console.error("Erro no fetch (problema de rede):", erro);
        mostrarErro(divErro);
        
    } finally {
        // O bloco 'finally' sempre executa, dando certo ou errado, garantindo que o botão volte ao normal
        btnSubmit.innerText = textoOriginal;
    }
});

// Função auxiliar para exibir o erro e ocultá-lo depois de 4 segundos
function mostrarErro(elementoDiv) {
    if (elementoDiv) {
        elementoDiv.style.display = 'block';
        setTimeout(() => {
            elementoDiv.style.display = 'none';
        }, 4000);
    }
}