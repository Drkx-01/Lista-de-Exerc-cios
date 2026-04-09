function mostrar(num) {
    let secoes = document.querySelectorAll('.secao');
    secoes.forEach(sec => sec.classList.remove('ativa'));

    document.getElementById('sec' + num).classList.add('ativa');
}

let modoAtivo = false;

function ativarJedi() {
    if (!modoAtivo) {
        document.body.style.background = "black";
        document.body.style.color = "lightgreen";

        document.getElementById("textoJedi").innerText = "Modo Jedi ATIVADO ✨";
        modoAtivo = true;
    } else {
        document.body.style.background = "white";
        document.body.style.color = "black";

        document.getElementById("textoJedi").innerText = "Modo Jedi DESATIVADO";
        modoAtivo = false;
    }
}

let xp = 0;

function ganharXP() {
    xp += 10;
    atualizarXP();
}

function perderXP() {
    xp -= 5;
    if (xp < 0) xp = 0; // não deixa negativo
    atualizarXP();
}

function atualizarXP() {
    document.getElementById("xp").innerText = xp;
}

let pontuacao = 0;

function responder(botao, correto) {
    let pergunta = botao.parentElement;

    // verifica se já foi respondida
    if (pergunta.classList.contains("respondida")) {
        return;
    }

    // marca como respondida
    pergunta.classList.add("respondida");

    if (correto) {
        pontuacao++;
        alert("Acertou! ✅");
    } else {
        alert("Errou! ❌");
    }

    document.getElementById("resultadoQuiz").innerText =
        "Pontuação: " + pontuacao;

    // desativa todos os botões da pergunta
    let botoes = pergunta.querySelectorAll("button");
    botoes.forEach(btn => btn.disabled = true);
}

function trocarTema() {
    document.body.classList.toggle("dark");
}

function mostrarDetalhe(texto) {
    document.getElementById("info").innerText = texto;
}