const inputTarefa = document.getElementById("input-tarefa")
const botaoAdicionar = document.getElementById("botao-adicionar");
const listaTarefas = document.getElementById("lista-tarefas");

let tarefas = [];

function salvarTarefas () {
    /*
    localStorage -> armazenamento local do navegador
    setItem -> salva no armazenamento do local do conteudo
    JSON.stringify(tarefas)-> pega a lista de tarefas e converte para texto (string) e armazena esse texto s 
    */ 
    localStorage.setItem ("tarefas", JSON.stringify(tarefas));
}

// funçao para mostrar tarefas na tela 
function mostrarTarefas() {
    listaTarefas.innerHTML = "";

    for(let i = 0; i < tarefas.length; i++) {
        const li = document.createElement("li");
        li.innerText = tarefas[i]

    }
}