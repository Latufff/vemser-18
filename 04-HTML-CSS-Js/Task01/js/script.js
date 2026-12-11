// Tamanho inicial da fonte
let tamanhoFonte = 100;

// Seleciona os botões
const aumentar = document.getElementById("aumentar");
const diminuir = document.getElementById("diminuir");
const contraste = document.getElementById("contraste");

// Aumenta o tamanho da fonte
aumentar?.addEventListener("click", function () {
    if (tamanhoFonte < 200) {
        tamanhoFonte += 10;

        document.documentElement.style.fontSize =
            tamanhoFonte + "%";
    }
});

// Diminui o tamanho da fonte
diminuir?.addEventListener("click", function () {
    if (tamanhoFonte > 100) {
        tamanhoFonte -= 10;

        document.documentElement.style.fontSize =
            tamanhoFonte + "%";
    }
});

// Alterna o alto contraste
contraste?.addEventListener("click", function () {
    const ativo = document.body.classList.toggle("alto-contraste");

    contraste.setAttribute("aria-pressed", ativo);
});

// Alterna o filtro da imagem
const filtro = document.getElementById("filtro-imagem");
const imagem = document.getElementById("imagem-banner");

filtro?.addEventListener("click", function () {
    const ativo = imagem.classList.toggle("filtro");

    filtro.setAttribute("aria-pressed", ativo);
});

// Atualiza o ano do rodapé
const ano = document.querySelector(".ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}

// Simula o envio do formulário
const formulario = document.getElementById("formulario");

formulario?.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("resultado").textContent =
        "Formulário validado com sucesso! Envio simulado.";

    formulario.reset();
});