function sortear(){
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    let sorteados = [];
    let numero;

    for (let i = 0; i < quantidade; i++) {
        numero = numeroAleatorio(de, ate);

        while (sorteados.includes(numero)) {
            numero = numeroAleatorio(de, ate);
        }

        sorteados.push(numero);
    }

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${sorteados}</label>`
    alterarBotaoReset();


}

function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

function alterarBotaoReset() {
    let reset = document.getElementById("btn-reiniciar");
    if (reset.classList.contains("container__botao-desabilitado")) {
        reset.classList.remove("container__botao-desabilitado");
        reset.classList.add("container__botao");
    } else {
        reset.classList.remove("container_botao");
        reset.classList.add("container__botao-desabilitado");
    }
}

function reiniciar() {
    document.getElementById("ate").value = "";
    document.getElementById("de").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("resultado").innerHTML = '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>'
    alterarBotaoReset();
}