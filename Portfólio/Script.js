
const campo = document.querySelector("#novoTexto");
const botao = document.querySelector("#alterar");
const paragrafo = document.querySelector("#paragrafo");

const cartao = document.querySelector("#cartao");
const botaoTema = document.querySelector("#botaoTema");
const botaoFonte = document.querySelector("#botaoFonte");

const botaoDiminuir = document.querySelector("#diminuirFonte");

botao.addEventListener("click", () => {
    paragrafo.textContent = campo.value;
});

botaoTema.addEventListener("click", () => {
    cartao.classList.toggle("escuro");
});

botaoFonte.addEventListener("click", () => {
    paragrafo.classList.toggle("fonte-alternativa");

    if (paragrafo.classList.contains("fonte-alternativa")) {
        botaoFonte.textContent = "Courier New";
    }
    else {
        botaoFonte.textContent = "Poppins";
    }
});

botaoDiminuir.addEventListener("click", () => {
    paragrafo.classList.toggle("fonte-menor");

    if (paragrafo.classList.contains("fonte-menor")) {
        botaoDiminuir.textContent = "Aumentar Fonte";
    } else {
        botaoDiminuir.textContent = "Diminuir Fonte";
    }
});