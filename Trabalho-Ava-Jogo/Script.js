const naipes = ["♠", "♥", "♦", "♣"];
const valores = ["A", "2", "3", "4", "5", "6", "7",
                 "8", "9", "10", "J", "Q", "K"];

let baralho = [];

let jogadorChips = 1000;
let cpuChips = 1000;
let pote = 0;

let maoJogador = [];
let maoCPU = [];
let mesa = [];

function criarBaralho() {
    let novoBaralho = [];

    for (let naipe of naipes) {
        for (let valor of valores) {
            novoBaralho.push(valor + naipe);
        }
    }

    return novoBaralho;
}

function embaralhar(baralho) {
    for (let i = baralho.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [baralho[i], baralho[j]] =
        [baralho[j], baralho[i]];
    }
}

function comprarCarta() {
    return baralho.pop();
}

function exibirCartas(id, cartas) {

    const area = document.getElementById(id);

    area.innerHTML = "";

    cartas.forEach(carta => {

        const div = document.createElement("div");
        div.className = "carta";
        div.textContent = carta;

        area.appendChild(div);
    });
}

function exibirCPUEscondida() {

    const area = document.getElementById("maoCPU");

    area.innerHTML = "";

    for(let i = 0; i < 2; i++) {

        const div = document.createElement("div");

        div.className = "carta";

        div.textContent = "🂠";

        area.appendChild(div);
    }
}

function atualizarInfo() {

    document.getElementById("chipsJogador")
        .textContent = jogadorChips;

    document.getElementById("chipsCPU")
        .textContent = cpuChips;

    document.getElementById("pote")
        .textContent = pote;
}

function novaRodada() {

    document.getElementById("resultado")
        .textContent = "";

    pote = 0;

    baralho = criarBaralho();

    embaralhar(baralho);

    maoJogador = [
        comprarCarta(),
        comprarCarta()
    ];

    maoCPU = [
        comprarCarta(),
        comprarCarta()
    ];

    mesa = [
        comprarCarta(),
        comprarCarta(),
        comprarCarta(),
        comprarCarta(),
        comprarCarta()
    ];

    exibirCartas("maoJogador", maoJogador);
    exibirCartas("mesa", mesa);
    exibirCPUEscondida();

    atualizarInfo();
}

function apostar(valor) {

    if(jogadorChips < valor) return;

    jogadorChips -= valor;
    cpuChips -= valor;

    pote += valor * 2;

    atualizarInfo();
}

function valorCarta(carta) {

    const valor = carta.slice(0, -1);

    const ranking = {
        "2":2,
        "3":3,
        "4":4,
        "5":5,
        "6":6,
        "7":7,
        "8":8,
        "9":9,
        "10":10,
        "J":11,
        "Q":12,
        "K":13,
        "A":14
    };

    return ranking[valor];
}

function avaliarMao(mao) {

    let maior = 0;

    mao.forEach(carta => {

        const valor = valorCarta(carta);

        if(valor > maior) {
            maior = valor;
        }

    });

    return maior;
}

function mostrarResultado() {

    exibirCartas("maoCPU", maoCPU);

    const pontosJogador =
        avaliarMao([...maoJogador, ...mesa]);

    const pontosCPU =
        avaliarMao([...maoCPU, ...mesa]);

    let mensagem = "";

    if (pontosJogador > pontosCPU) {

        jogadorChips += pote;

        mensagem = "🎉 Você venceu!";

    } else if (pontosCPU > pontosJogador) {

        cpuChips += pote;

        mensagem = "🤖 CPU venceu!";

    } else {

        jogadorChips += pote / 2;
        cpuChips += pote / 2;

        mensagem = "🤝 Empate!";
    }

    pote = 0;

    atualizarInfo();

    document.getElementById("resultado")
        .textContent = mensagem;
}

novaRodada();