const campo = document.querySelector("#mensagem");
const botaoAdicionar = document.querySelector("#adicionar-tarefa");
const listaTarefas = document.querySelector("#lista-tarefas");

botaoAdicionar.addEventListener("click", function () {

    if (campo.value.trim() === "") {
        alert("Por favor, digite uma tarefa.");
        return;
    }

    const semTarefas = document.querySelector("#sem-tarefas");

if (semTarefas) {
    semTarefas.remove();
}

    // cria o card
    const card = document.createElement("li");
    card.classList.add("card");

    // cria o texto
    const texto = document.createElement("span");
    texto.textContent = campo.value;

    // cria o botão X
    const botaoX = document.createElement("button");
    botaoX.textContent = "X";
    botaoX.classList.add("btn-x");

    // botão exclui o card
    botaoX.addEventListener("click", function () {
        card.remove();
    });

    // adiciona conteúdo ao card
    card.appendChild(texto);
    card.appendChild(botaoX);

    // adiciona card na lista
    listaTarefas.appendChild(card);

    // limpa o input
    campo.value = "";
});