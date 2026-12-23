const presentes = document.querySelectorAll(".presente");
const modal = document.getElementById("modal-presente");
const titulo = document.getElementById("titulo-presente");
const mensagem = document.getElementById("mensagem-presente");
const fechar = document.getElementById("fechar-modal");

const fotoEsquerda = document.getElementById("foto-esquerda");
const fotoDireita = document.getElementById("foto-direita");

const areaCartas = document.getElementById("area-cartas");
const presentesAbertos = new Set();

const surpresas = [
    {
        titulo: "Um presente de amor 🧡",
        mensagem: "O melhor presente da vida não veio embrulhado. É ter vocês todos os dias ao lado, construindo a nossa família!",
        foto1: "ativos/imagens/foto-presente-1a.jpg",
        foto2: "ativos/imagens/foto-presente-1b.jpg"
    },
    {
        titulo: "Nossa família 🎄",
        mensagem: "Que nunca faltem motivos para estarmos juntos, abraços, união e muito amor na nossa família.",
        foto1: "ativos/imagens/foto-presente-2a.jpg",
        foto2: "ativos/imagens/foto-presente-2b.jpg"
    },
    {
        titulo: "A magia continua ✨",
        mensagem: "A magia do Natal não está apenas nas luzes ou nos presentes. Ela vive na nossa criança interior, e em cada momento que passamos juntos.",
        foto1: "ativos/imagens/foto-presente-3a.jpg",
        foto2: "ativos/imagens/foto-presente-3b.jpg"
    }
];

presentes.forEach((presente) => {
    presente.addEventListener("click", () => {
        const indice = Number(presente.dataset.presente);
        const surpresa = surpresas[indice];

        titulo.textContent = surpresa.titulo;
        mensagem.textContent = surpresa.mensagem;

        fotoEsquerda.src = surpresa.foto1;
        fotoDireita.src = surpresa.foto2;

        modal.classList.add("aberto");

presentesAbertos.add(indice);

if (presentesAbertos.size === 3) {
    areaCartas.style.display = "block";
}

    });
});

fechar.addEventListener("click", () => {
    modal.classList.remove("aberto");
});

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        modal.classList.remove("aberto");
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        modal.classList.remove("aberto");
    }
});

/* NEVE ANIMADA */

const areaNeve = document.getElementById("neve");

if (areaNeve && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const quantidadeFlocos = 35;

    for (let i = 0; i < quantidadeFlocos; i++) {
        const floco = document.createElement("span");

        floco.classList.add("floco");
        floco.textContent = Math.random() > 0.5 ? "❄" : "❅";

        floco.style.left = Math.random() * 100 + "%";
        floco.style.fontSize = (Math.random() * 12 + 9) + "px";
        floco.style.animationDuration = (Math.random() * 10 + 8) + "s";
        floco.style.animationDelay = (Math.random() * -15) + "s";

        areaNeve.appendChild(floco);
    }
}
/* ABRIR E FECHAR CARTAS */

const botoesCartas = document.querySelectorAll(".carta-familia");
const botoesFecharCartas = document.querySelectorAll("[data-fechar-carta]");

botoesCartas.forEach((botao) => {
    botao.addEventListener("click", () => {
        const nomeCarta = botao.dataset.carta;
        const modalCarta = document.getElementById("modal-carta-" + nomeCarta);

        if (modalCarta) {
            modalCarta.classList.add("aberto");
        }
    });
});

botoesFecharCartas.forEach((botao) => {
    botao.addEventListener("click", () => {
        botao.closest(".modal-carta").classList.remove("aberto");
    });
});

document.querySelectorAll(".modal-carta").forEach((modalCarta) => {
    modalCarta.addEventListener("click", (evento) => {
        if (evento.target === modalCarta) {
            modalCarta.classList.remove("aberto");
        }
    });
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        document.querySelectorAll(".modal-carta.aberto").forEach((modalCarta) => {
            modalCarta.classList.remove("aberto");
        });
    }
});
/* MÚSICA DE NATAL */

const musicaNatal = document.getElementById("musica-natal");
const controleMusica = document.getElementById("controle-musica");

controleMusica.addEventListener("click", () => {
    if (musicaNatal.paused) {
        musicaNatal.play();
        controleMusica.textContent = "🔇 Pausar música";
    } else {
        musicaNatal.pause();
        controleMusica.textContent = "🎵 Ligar música";
    }
});
/* DESBLOQUEAR MENSAGEM FINAL */

const cartasJaAbertas = new Set();
const mensagemFinal = document.getElementById("mensagem-final");

let mensagemFinalFechada = false;

document.querySelectorAll(".carta-familia").forEach((botao) => {
    botao.addEventListener("click", () => {
        cartasJaAbertas.add(botao.dataset.carta);
    });
});

function verificarMensagemFinal() {
    const algumaCartaAberta = document.querySelector(".modal-carta.aberto");

    if (
        cartasJaAbertas.size === 2 &&
        !algumaCartaAberta &&
        !mensagemFinalFechada
    ) {
        mensagemFinal.classList.add("visivel");
    }
}

document.addEventListener("click", () => {
    verificarMensagemFinal();
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        setTimeout(verificarMensagemFinal, 50);
    }
});

/* FECHAR MENSAGEM FINAL */

const fecharMensagemFinal = document.getElementById("fechar-mensagem-final");

fecharMensagemFinal.addEventListener("click", () => {
    mensagemFinal.classList.remove("visivel");
    mensagemFinalFechada = true;
});