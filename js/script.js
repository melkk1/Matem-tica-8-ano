/* 
   PERGUNTAS
 */

const perguntas = [
    {
        pergunta: "Uma sala tem largura x metros e comprimento x + 3 metros. Sua área é 70 m². Qual é a largura da sala?",
        respostas: [
            "5 m",
            "6 m",
            "7 m",
            "8 m",
            "10 m"
        ],
        correto: 2
    },

    {
        pergunta: "Uma quadra tem largura x metros e comprimento x + 4 metros. Sua área é 96 m². Qual é a largura da quadra?",
        respostas: [
            "6 m",
            "8 m",
            "10 m",
            "12 m",
            "14 m"
        ],
        correto: 1
    },

    {
        pergunta: "Uma região retangular possui dimensões representadas na imagem. Sabendo que sua área é 21 m², qual é o valor de x?",
        respostas: [
            "1",
            "2",
            "3",
            "4",
            "-6"
        ],
        correto: 2
    },

    {
        pergunta: "O lucro de uma empresa é dado por L = -x² + 36x. Para quais valores de x o lucro será de R$ 180?",
        respostas: [
            "{5, 31}",
            "{6, 30}",
            "{9, 20}",
            "{10, 18}",
            "{12, 24}"
        ],
        correto: 1
    },

    {
        pergunta: "Uma equação do 2º grau possui as raízes x₁ = 2 e x₂ = -3. Qual equação possui essas soluções?",
        respostas: [
            "x² + x - 6 = 0",
            "x² - x - 6 = 0",
            "x² + 5x + 6 = 0",
            "x² - 5x + 6 = 0",
            "x² + x - 1 = 0"
        ],
        correto: 0
    },

    {
        pergunta: "Considere a equação -x² - 4x + 5 = 0. Quais são suas soluções?",
        respostas: [
            "x' = 2 e x'' = -1",
            "x' = -10 e x'' = -1",
            "x' = -5 e x'' = 1",
            "x' = 5 e x'' = 1",
            "x' = 6 e x'' = -6"
        ],
        correto: 2
    },

    {
        pergunta: "A temperatura de um sensor é representada por uma função de t, em horas. Em quais momentos o sensor registrou 15 °C?",
        respostas: [
            "1 e 7 horas",
            "2 e 6 horas",
            "4 e 5 horas",
            "3 e 6 horas",
            "3 e 5 horas"
        ],
        correto: 4
    },

    {
        pergunta: "A produção de uma indústria é dada por P = -t² + 13t. Em quais momentos a produção foi de 36 unidades?",
        respostas: [
            "3 e 10 horas",
            "4 e 9 horas",
            "5 e 8 horas",
            "6 e 7 horas",
            "4 e 8 horas"
        ],
        correto: 1
    }
];


/* 
   CONFIGURAÇÕES
 */

const TEMPO_POR_PERGUNTA = 45;
const PONTOS_POR_ACERTO = 100;


/* 
   VARIÁVEIS
*/

let perguntasJogo = [];
let indice = 0;
let pontos = 0;
let acertos = 0;
let erros = 0;
let jogador = "";
let avatar = "😎";
let tempo = TEMPO_POR_PERGUNTA;
let timer;


/* 
   ELEMENTOS
 */

const txtNome = document.getElementById("txtNome");
const btnIniciar = document.getElementById("btnIniciar");
const telaInicio = document.getElementById("inicio");
const telaJogo = document.getElementById("jogo");
const telaFim = document.getElementById("fim");
const perguntaTela = document.getElementById("pergunta");
const alternativasTela = document.getElementById("alternativas");
const pontosTela = document.getElementById("pontos");
const nomeJogador = document.getElementById("nomeJogador");
const avatarJogador = document.getElementById("avatarJogador");
const progressoTexto = document.getElementById("progressoTexto");
const progressoBarra = document.getElementById("progressoBarra");
const cronometro = document.getElementById("cronometro");
const feedback = document.getElementById("feedback");
const acertosTela = document.getElementById("acertos");
const errosTela = document.getElementById("erros");
const pontuacaoFinal = document.getElementById("pontuacaoFinal");
const medalha = document.getElementById("medalha");
const classificacao = document.getElementById("classificacao");
const estrelas = document.getElementById("estrelas");
const textoEstrelas = document.getElementById("textoEstrelas");
const mensagemFinal = document.getElementById("mensagemFinal");
const emojis = document.querySelectorAll(".emoji");


/*
   INICIAR
 */

btnIniciar.addEventListener("click", iniciarJogo);


/* 
   AVATARES
*/

emojis.forEach(function(emoji) {
    emoji.addEventListener("click", function() {

        emojis.forEach(function(e) {
            e.classList.remove("selecionado");
        });

        this.classList.add("selecionado");
        avatar = this.textContent;
    });
});


/*
   INICIAR JOGO
*/

function iniciarJogo() {

    jogador = txtNome.value.trim();

    if (jogador === "") {
        alert("Digite o seu nome!");
        txtNome.focus();
        return;
    }

    /* Reset */

    indice = 0;
    pontos = 0;
    acertos = 0;
    erros = 0;

    /* Copia e embaralha perguntas */

    perguntasJogo = [...perguntas];
    embaralhar(perguntasJogo);

    /* Dados do jogador */

    nomeJogador.textContent = jogador;
    avatarJogador.textContent = avatar;
    pontosTela.textContent = pontos;

    /* Troca tela */

    telaInicio.classList.add("oculto");
    telaFim.classList.add("oculto");
    telaJogo.classList.remove("oculto");

    /* Carrega pergunta */

    carregarPergunta();
}


/* 
   CARREGAR PERGUNTA
 */

function carregarPergunta() {

    clearInterval(timer);

    alternativasTela.innerHTML = "";
    feedback.textContent = "";
    feedback.className = "feedback";

    if (indice >= perguntasJogo.length) {
        finalizarJogo();
        return;
    }

    const atual = perguntasJogo[indice];

    /* Pergunta */

    perguntaTela.textContent = atual.pergunta;

    /* Número e barra */

    const numero = indice + 1;
    const total = perguntasJogo.length;

    progressoTexto.textContent = `Pergunta ${numero} de ${total}`;

    const porcentagem = (numero / total) * 100;

    progressoBarra.style.width = `${porcentagem}%`;


    /* PREPARAR RESPOSTAS */

    let respostas = [];

    atual.respostas.forEach(function(texto, index) {

        respostas.push({
            texto: texto,
            correta: index === atual.correto
        });

    });


    /* Embaralhar alternativas */

    embaralhar(respostas);


    /* CRIAR BOTÕES */

    respostas.forEach(function(resposta) {

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "alternativa";
        botao.textContent = resposta.texto;

        botao.addEventListener("click", function() {
            responder(resposta.correta, botao);
        });

        alternativasTela.appendChild(botao);

    });


    /* Inicia tempo */

    iniciarCronometro();
}


/*
   CRONÔMETRO
 */

function iniciarCronometro() {

    clearInterval(timer);

    tempo = TEMPO_POR_PERGUNTA;

    atualizarCronometro();

    timer = setInterval(function() {

        tempo--;

        atualizarCronometro();

        if (tempo <= 0) {

            clearInterval(timer);

            tempoEsgotado();
        }

    }, 1000);
}


function atualizarCronometro() {

    cronometro.textContent = `⏱️ ${tempo}`;

    if (tempo <= 5) {

        cronometro.classList.add("tempoCritico");

    } else {

        cronometro.classList.remove("tempoCritico");

    }
}


/*
   SONS DO QUIZ
 */

const audioAcerto = new Audio("./som/acerto.mp3");
const audioErro = new Audio("./som/No.mp3");
const audioVencedor = new Audio("./som/vencedor.mp3");
const audioPerdeu = new Audio("./som/perdeu.mp3");


/* 
   FUNÇÕES DOS SONS
 */

function somAcerto() {

    audioAcerto.currentTime = 0;
    audioAcerto.play();
}


function somErro() {

    audioErro.currentTime = 0;
    audioErro.play();
}


function somVencedor() {

    audioVencedor.currentTime = 0;
    audioVencedor.play();
}


function somPerdeu() {

    audioPerdeu.currentTime = 0;
    audioPerdeu.play();
}


/* 
   RESPONDER
 */

function responder(correta, botao) {

    clearInterval(timer);

    /* Impede clicar novamente */

    const botoes = document.querySelectorAll(".alternativa");

    botoes.forEach(function(b) {
        b.disabled = true;
    });


    /* ACERTO */

    if (correta) {

        somAcerto();

        acertos++;

        pontos += PONTOS_POR_ACERTO;

        botao.classList.add("correta");

        feedback.textContent =
            `✓ CORRETO! +${PONTOS_POR_ACERTO} PONTOS`;

        feedback.classList.add("correto");

    }


    /* ERRO */

    else {

        somErro();

        erros++;

        botao.classList.add("errada");

        feedback.textContent = "✕ RESPOSTA INCORRETA";

        feedback.classList.add("errado");

        mostrarRespostaCorreta();
    }


    pontosTela.textContent = pontos;


    /* Próxima pergunta */

    setTimeout(function() {

        indice++;

        carregarPergunta();

    }, 1200);
}


/*
   MOSTRAR RESPOSTA CORRETA
 */

function mostrarRespostaCorreta() {

    const atual = perguntasJogo[indice];

    const botoes = document.querySelectorAll(".alternativa");

    botoes.forEach(function(botao) {

        if (
            atual.correto !== null &&
            botao.textContent === atual.respostas[atual.correto]
        ) {
            botao.classList.add("correta");
        }

    });
}


/* 
   TEMPO ESGOTADO
 */

function tempoEsgotado() {

    somErro();

    erros++;

    feedback.textContent = "⏰ TEMPO ESGOTADO!";

    feedback.classList.add("errado");

    const botoes = document.querySelectorAll(".alternativa");

    botoes.forEach(function(botao) {
        botao.disabled = true;
    });

    mostrarRespostaCorreta();

    setTimeout(function() {

        indice++;

        carregarPergunta();

    }, 1200);
}


/* 
   FINAL
 */

function finalizarJogo() {

    clearInterval(timer);

    telaJogo.classList.add("oculto");

    telaFim.classList.remove("oculto");


    if (acertos <= 1) {

        somPerdeu();

        mensagemFinal.innerHTML =
            `${avatar} <b>${jogador}</b>, perdeu betinha 🫵🤣`;

    } else {

        somVencedor();

        mensagemFinal.innerHTML =
            `${avatar} <b>${jogador}</b>, parabéns! 🎉`;
    }


    acertosTela.textContent = acertos;

    errosTela.textContent = erros;

    pontuacaoFinal.textContent = pontos;


    calcularEstrelas();

    calcularMedalha();
}


/*
   ESTRELAS
 */

function calcularEstrelas() {

    const total = perguntasJogo.length;

    const porcentagem = (acertos / total) * 100;

    let quantidade = 1;


    if (porcentagem === 100) {

        quantidade = 5;

        textoEstrelas.textContent =
            "PERFEITO! VOCÊ DOMINOU O QUIZ!";

    }

    else if (porcentagem >= 80) {

        quantidade = 4;

        textoEstrelas.textContent =
            "EXCELENTE DESEMPENHO!";

    }

    else if (porcentagem >= 60) {

        quantidade = 3;

        textoEstrelas.textContent =
            "MUITO BOM!";

    }

    else if (porcentagem >= 40) {

        quantidade = 2;

        textoEstrelas.textContent =
            "VOCÊ ESTÁ EVOLUINDO!";

    }

    else {

        quantidade = 1;

        textoEstrelas.textContent =
            "CONTINUE TREINANDO!";
    }


    estrelas.textContent = "⭐".repeat(quantidade);
}


/* 
   MEDALHA
 */

function calcularMedalha() {

    const total = perguntasJogo.length;

    const porcentagem = (acertos / total) * 100;


    if (porcentagem >= 80) {

        medalha.textContent = "🥇";

        classificacao.textContent =
            "MEDALHA DE OURO";

    }

    else if (porcentagem >= 60) {

        medalha.textContent = "🥈";

        classificacao.textContent =
            "MEDALHA DE PRATA";

    }

    else {

        medalha.textContent = "🥉";

        classificacao.textContent =
            "MEDALHA DE BRONZE";
    }
}


/* 
   EMBARALHAR
 */

function embaralhar(array) {

    for (
        let i = array.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] =
            [array[j], array[i]];
    }

    return array;
}


/* 
   REINICIAR
 */

function reiniciar() {

    clearInterval(timer);

    indice = 0;
    pontos = 0;
    acertos = 0;
    erros = 0;

    jogador = "";

    avatar = "😎";

    txtNome.value = "";


    emojis.forEach(function(emoji) {

        emoji.classList.remove("selecionado");

    });


    if (emojis.length > 0) {

        emojis[0].classList.add("selecionado");

    }


    pontosTela.textContent = "0";

    progressoBarra.style.width = "0%";

    progressoTexto.textContent =
        "Pergunta 1 de 8";

    cronometro.textContent =
        `⏱️ ${TEMPO_POR_PERGUNTA}`;

    cronometro.classList.remove("tempoCritico");


    telaFim.classList.add("oculto");

    telaJogo.classList.add("oculto");

    telaInicio.classList.remove("oculto");

    txtNome.focus();
}


/*ENTER */

txtNome.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        iniciarJogo();

    }

});