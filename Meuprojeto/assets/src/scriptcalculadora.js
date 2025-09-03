// Inicializa o contador
let count = 0;

// Referência ao botão e ao elemento que mostra o contador
const contadorElement = document.getElementById('contador');
const incrementBtn = document.getElementById('incrementBtn');

// Função para incrementar o contador
function incrementar() {
    count++; // Incrementa o valor da variável
    contadorElement.innerText = count; // Atualiza o valor exibido no HTML
}

// Adiciona o evento de clique no botão
incrementBtn.addEventListener('click', incrementar);
