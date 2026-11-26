const botao = document.getElementById("sortear");
const result = document.getElementById("icons");
const digitar = document.getElementById("digitar");
const btnTestar = document.getElementById("btnTestar");
const descartados = document.getElementById("descartados");
const tentativasHTML = document.getElementById("tentativas");
const status = document.getElementById("status");

const cabeca = document.getElementById("cabeca");
const corpo = document.getElementById("corpo");
const bracoE = document.getElementById("bracoE");
const bracoD = document.getElementById("bracoD");
const pernaE = document.getElementById("pernaE");
const pernaD = document.getElementById("pernaD");
const rosto = document.getElementById("rosto");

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

    if (tentativas == 6) {
        cabeca.style.display = "block";
    }

    if (tentativas == 5) {
        corpo.style.display = "block";
    }

    if (tentativas == 4) {
        bracoE.style.display = "block";
    }

    if (tentativas == 3) {
        bracoD.style.display = "block";
    }

    if (tentativas == 2) {
        pernaE.style.display = "block";
    }

    if (tentativas == 1) {
        pernaD.style.display = "block";
    }

    if (tentativas == 0) {
        rosto.style.display = "block";
    }
}