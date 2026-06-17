// script.js

// Variáveis globais ("ocupadas" ou "livres")
let sistemaOcupado = false;
let usuarioNome = "";
let usuarioLogin = "";
let usuarioSenha = "";

function cadastrar() {
    // 1. Verifica se as variáveis já estão ocupadas
    if (sistemaOcupado === true) {
        alert("Erro: Já existe uma pessoa cadastrada! Utilize o botão 'Limpar' antes de fazer um novo cadastro.");
        return; // Interrompe a função aqui
    }

    // 2. Captura o que foi digitado
    const nomeInput = document.getElementById('nome').value;
    const loginInput = document.getElementById('login').value;
    const senhaInput = document.getElementById('senha').value;

    // Validação extra: impede cadastro de campos vazios
    if (nomeInput === "" || loginInput === "" || senhaInput === "") {
        alert("Por favor, preencha todos os campos antes de cadastrar.");
        return;
    }

    // 3. Ocupa as variáveis com os novos dados
    usuarioNome = nomeInput;
    usuarioLogin = loginInput;
    usuarioSenha = senhaInput;
    sistemaOcupado = true; // Trava o sistema para novos cadastros

    // 4. Mostra mensagem de sucesso
    const divResultado = document.getElementById('resultado');
    divResultado.innerHTML = "Cadastro realizado com sucesso!";
    divResultado.style.color = "#00ff88"; // Cor verde
}

function limpar() {
    // 1. Libera as variáveis (desocupa o sistema)
    sistemaOcupado = false;
    usuarioNome = "";
    usuarioLogin = "";
    usuarioSenha = "";

    // 2. Limpa os campos de texto na tela
    document.getElementById('nome').value = "";
    document.getElementById('login').value = "";
    document.getElementById('senha').value = "";

    // 3. Atualiza a mensagem na tela
    const divResultado = document.getElementById('resultado');
    divResultado.innerHTML = "Sistema limpo e pronto para novo cadastro.";
    divResultado.style.color = "#e0e0e0"; // Cor padrão
}

function mostrarDados() {
    const divResultado = document.getElementById('resultado');

    // 1. Verifica se há dados para mostrar
    if (sistemaOcupado === false) {
        divResultado.innerHTML = "Nenhum usuário cadastrado no momento.";
        divResultado.style.color = "#ff4c4c"; // Cor vermelha
        return;
    }

    // 2. Exibe os dados das variáveis ocupadas
    divResultado.innerHTML = `
        <strong>Nome:</strong> ${usuarioNome} <br>
        <strong>Login:</strong> ${usuarioLogin} <br>
        <strong>Senha:</strong> ${usuarioSenha}
    `;
    divResultado.style.color = "#0d6efd"; // Cor azul
}