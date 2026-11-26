const botao = document.getElementById("sortear");
const result = document.getElementById("icons");
const digitar = document.getElementById("digitar");
const btnTestar = document.getElementById("btnTestar");
const descartados = document.getElementById("descartados");
const tentativasHTML = document.getElementById("tentativas");
const status = document.getElementById("status");

let palavras = ["SUPER", "CATEDRAL", "AURORA", "RADIO", "ESCORPIAO", "SUPERNOVA", "JABUTICABEIRA", "CURIOSO", "ACONTECE", "MARIA", "MONSTROS", "MENINOS E MENINAS", "PILANTRA", "JULHO", "ME LAMBE", "LOUQUINHO", "SANTO", "IDIOTA", "HOTEL SAN DIEGO", "BARCELONA"];
let tentativas = 7;
let escondidaP = "";

botao.addEventListener("click", function() {

    let numero = Math.floor(Math.random() * palavras.length);
    escondidaP = palavras[numero];
    result.innerHTML = "_ ".repeat(escondidaP.length);

});

let letrasUsadas = [];
let letrasErradas = [];

function testarLetra() {

    let letra = digitar.value.toUpperCase();

    if (letra == "" || letrasUsadas.includes(letra)) {
        return;
    }

    letrasUsadas.push(letra);

    if (escondidaP.includes(letra)) {

        let palavraExibida = "";

        for (let i = 0; i < escondidaP.length; i++) {

            if (letrasUsadas.includes(escondidaP[i])) {
                palavraExibida += escondidaP[i] + " ";
            } else {
                palavraExibida += "_ ";
            }
        }

        result.innerHTML = palavraExibida;

    } else {

        tentativas--;

        letrasErradas.push(letra);

        tentativasHTML.innerHTML = tentativas;

        descartados.innerHTML = letrasErradas.join(", ");

        desenharBoneco();
    }

    digitar.value = "";
}

btnTestar.addEventListener("click", testarLetra);

function desenharBoneco() {

    let partes = [
        "cabeca",
        "corpo",
        "bracoE",
        "bracoD",
        "pernaE",
        "pernaD",
        "rosto"
    ];

    let erros = 7 - tentativas;

    if (erros > 0) {
        document.getElementById(partes[erros - 1]).style.display = "block";
    }
}

if (tentativas === 0 && !ganhou) {
    status.innerHTML = "Que pena! Tente novamente!";
    finalizarJogo();
}else if{
    status.innerHTML = "Parabéns! Você conseguiu adivinhar a música!";
    finalizarJogo();
}