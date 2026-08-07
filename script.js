let numeroAleatorio;
let tentativas = 0;

function iniciarJogo() {

    numeroAleatorio = Math.floor(Math.random() * 999) + 1;

    tentativas = 0;

    document.getElementById("inicio").classList.add("escondido");

    document.getElementById("fim").classList.add("escondido");

    document.getElementById("jogo").classList.remove("escondido");

    document.getElementById("tentativas").innerHTML =
        "Tentativas: 0";

    document.getElementById("mensagem").innerHTML =
        "Tente adivinhar o número entre 1 e 999.";

    document.getElementById("chute").value = "";

    document.getElementById("chute").focus();
}


function verificarChute() {

    let chute = Number(document.getElementById("chute").value);

    if (chute < 1 || chute > 999) {

        document.getElementById("mensagem").innerHTML =
            "Digite um número entre 1 e 999!";

        return;
    }

    tentativas++;

    if (chute > numeroAleatorio) {

        document.getElementById("mensagem").innerHTML =
            "O número escolhido é MENOR que o seu chute.";

    }

    else if (chute < numeroAleatorio) {

        document.getElementById("mensagem").innerHTML =
            "O número escolhido é MAIOR que o seu chute.";

    }

    else {

        document.getElementById("jogo").classList.add("escondido");

        document.getElementById("fim").classList.remove("escondido");

        document.getElementById("resultado").innerHTML =
            "Você acertou o número " +
            numeroAleatorio +
            " em " +
            tentativas +
            " tentativa(s)!";
    }

    document.getElementById("tentativas").innerHTML =
        "Tentativas: " + tentativas;

    document.getElementById("chute").value = "";

    document.getElementById("chute").focus();
}


function novoJogo() {

    document.getElementById("fim").classList.add("escondido");

    document.getElementById("inicio").classList.remove("escondido");
}