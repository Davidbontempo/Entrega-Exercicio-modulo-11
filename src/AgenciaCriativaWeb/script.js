document.addEventListener("DOMContentLoaded", () => {


    // =========================================
    // 1. FECHAR MENU MOBILE AO CLICAR EM UM LINK
    // =========================================

    const menuCheckbox = document.getElementById("menu-toggle");
    const linksMenu = document.querySelectorAll(".navegacao__lista a");

    linksMenu.forEach(link => {
        link.addEventListener("click", () => {
            if (menuCheckbox && menuCheckbox.checked) {
                menuCheckbox.checked = false;
            }
        });
    });

// =========================================
// 2. ANIMAÇÃO SUAVE AO ROLAR (INTERSECTION OBSERVER)
// =========================================
const elementosAnimados = document.querySelectorAll(
    ".card-servico, .card-depoimento, .sobre__texto, .sobre__imagem, .contato__info, .contato__form"
);

const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            obs.unobserve(entrada.target); // Anima apenas uma vez
        }
    });
}, {
    threshold: 0.15 // Dispara quando 15% do elemento aparece na tela
});

elementosAnimados.forEach(el => {
    el.classList.add("oculto-animacao");
    observador.unobserve(el);
});

// =========================================
// 3. DESTACAR LINK DO MENU CONFORME A ROLAGEM
// =========================================
const secoes = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
    const posicaoScroll = window.scrollY + 150;

    secoes.forEach(secao => {
        const topoSecao = secao.offsetTop;
        const alturaSecao = secao.offsetHeight;
        const idSecao = secao.getAttribute("id");
        const linkCorrespondente = document.querySelector(`.navegacao__lista a[href="#${idSecao}"]`);

        if (linkCorrespondente && !linkCorrespondente.classList.contains("btn-destaque")) {
            if (posicaoScroll >= topoSecao && posicaoScroll < topoSecao + alturaSecao) {
                linkCorrespondente.classList.add("ativo");
            } else {
                linkCorrespondente.classList.remove("ativo");
            }
        }
    });
});

// =========================================
// 4. VALIDAÇÃO E ENVIO SIMULADO DO FORMULÁRIO
// =========================================
const formulario = document.querySelector(".contato_form");

if (formulario) {
    // Cria um elemento de aviso logo abaixo do botão
    const caixaFeedback = document.createElement("div");
    caixaFeedback.className = "mensagem-feedback";
    formulario.appendChild(caixaFeedback);

    formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Impede o recarregamento da página

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();
        const botaoSubmit = formulario.querySelector("button[type='submit']");

        // Validação simples de e-mail
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (nome.length < 3) {
            exibirFeedback("Por favor, digite seu nome completo (mínimo 3 letras).", "erro");
            return;
        }

        if (mensagem.length < 10) {
            exibirFeedback("Escreva uma mensagem com pelo menos 10 caracteres.", "erro");
            return;
        }

        // Simulação de envio
        botaoSubmit.disabled = true;
        botaoSubmit.textContent = "Enviando...";

        setTimeout(() => {
            exibirFeedback(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.`, "sucesso");
            formulario.reset();
            botaoSubmit.disabled = false;
            botaoSubmit.textContent = "Enviar Mensagem";
        }, 800);
    });

    function exibirFeedback(texto, tipo) {
        caixaFeedback.textContent = texto;
        caixaFeedback.className = `mensagem-feedback ${tipo}`;
    }
}
});

