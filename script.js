// Selecionando os elementos do formulário

const formulario = document.querySelector("form");

const nome = document.getElementById("nome");
const nascimento = document.getElementById("nascimento");
const cpf = document.getElementById("cpf");
const sexo = document.getElementById("sexo");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const declaracao = document.getElementById("declaracao");

const btnEnviar = document.querySelector('button[type="submit"]');
const btnCancelar = document.querySelector('button[type="reset"]');


// Função para mostrar mensagens de erro

function mostrarErro(campo, mensagem) {
    removerErro(campo);

    campo.style.border = "1px solid #dc2626";

    const erro = document.createElement("small");

    erro.className = "mensagem-erro";
    erro.textContent = mensagem;
    erro.style.color = "#dc2626";
    erro.style.fontSize = "12px";
    erro.style.display = "block";
    erro.style.marginTop = "5px";

    campo.insertAdjacentElement("afterend", erro);
}


// Função para remover mensagens de erro

function removerErro(campo) {
    campo.style.border = "";

    const erro = campo.nextElementSibling;

    if (erro && erro.classList.contains("mensagem-erro")) {
        erro.remove();
    }
}


// Máscara do CPF

cpf.addEventListener("input", function () {
    let valor = cpf.value.replace(/\D/g, "");

    valor = valor.slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpf.value = valor;
});


// Máscara do telefone

telefone.addEventListener("input", function () {
    let valor = telefone.value.replace(/\D/g, "");

    valor = valor.slice(0, 11);

    valor = valor.replace(/^(\d{2})(\d)/, "($1) $2");
    valor = valor.replace(/(\d)(\d{4})$/, "$1-$2");

    telefone.value = valor;
});


// Validação do nome completo

function validarNome() {
    const valor = nome.value.trim();

    if (valor.split(/\s+/).length < 2) {
        mostrarErro(nome, "Insira seu nome completo");
        return false;
    }

    removerErro(nome);
    return true;
}


// Validação da data de nascimento

function validarNascimento() {
    const hoje = new Date();

    const data = new Date(nascimento.value + "T00:00:00");

    if (!nascimento.value || isNaN(data.getTime()) || data > hoje) {
        mostrarErro(nascimento, "Insira uma data de nascimento válida");
        return false;
    }

    removerErro(nascimento);
    return true;
}


// Validação do CPF

function validarCPF() {
    const numero = cpf.value.replace(/\D/g, "");

    if (numero.length !== 11 || /^(\d)\1{10}$/.test(numero)) {
        mostrarErro(cpf, "Insira um CPF válido");
        return false;
    }

    let soma = 0;

    // Verificação do primeiro dígito

    for (let i = 0; i < 9; i++) {
        soma += Number(numero[i]) * (10 - i);
    }

    let digito = (soma * 10) % 11;

    if (digito === 10) {
        digito = 0;
    }

    if (digito !== Number(numero[9])) {
        mostrarErro(cpf, "Insira um CPF válido");
        return false;
    }

    // Verificação do segundo dígito

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numero[i]) * (11 - i);
    }

    digito = (soma * 10) % 11;

    if (digito === 10) {
        digito = 0;
    }

    if (digito !== Number(numero[10])) {
        mostrarErro(cpf, "Insira um CPF válido");
        return false;
    }

    removerErro(cpf);
    return true;
}


// Validação do campo sexo

function validarSexo() {
    if (sexo.value === "") {
        mostrarErro(sexo, "Selecione uma opção");
        return false;
    }

    removerErro(sexo);
    return true;
}


// Validação do e-mail

function validarEmail() {
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formato.test(email.value.trim())) {
        mostrarErro(email, "Insira um e-mail válido");
        return false;
    }

    removerErro(email);
    return true;
}


// Validação do telefone

function validarTelefone() {
    const numero = telefone.value.replace(/\D/g, "");

    const formato = /^[1-9]\d9\d{8}$/;

    if (!formato.test(numero)) {
        mostrarErro(telefone, "Insira um telefone válido");
        return false;
    }

    removerErro(telefone);
    return true;
}


// Validação dos termos e condições

function validarTermos() {
    if (!declaracao.checked) {
        mostrarErro(declaracao, "Aceite os termos e condições");
        return false;
    }

    removerErro(declaracao);
    return true;
}


// Validação ao sair dos campos

nome.addEventListener("blur", validarNome);

nascimento.addEventListener("blur", validarNascimento);

cpf.addEventListener("blur", validarCPF);

sexo.addEventListener("change", validarSexo);

email.addEventListener("blur", validarEmail);

telefone.addEventListener("blur", validarTelefone);

declaracao.addEventListener("change", validarTermos);


// Lista dos campos do formulário

const campos = [
    nome,
    nascimento,
    cpf,
    sexo,
    email,
    telefone,
    declaracao
];


// Remover erros enquanto o usuário digita

campos.forEach(function (campo) {
    campo.addEventListener("input", function () {
        removerErro(campo);
    });
});


// Validação no envio do formulário

function enviarFormulario(evento) {
    evento.preventDefault();

    const resultados = [
        validarNome(),
        validarNascimento(),
        validarCPF(),
        validarSexo(),
        validarEmail(),
        validarTelefone(),
        validarTermos()
    ];

    const formularioValido = resultados.every(function (resultado) {
        return resultado === true;
    });

    if (formularioValido) {
        alert("Inscrição validada com sucesso!");
    } else {
        const primeiroErro = campos.find(function (campo, indice) {
            return resultados[indice] === false;
        });

        primeiroErro.focus();
    }
}


// Evento do botão Enviar cadastro

btnEnviar.addEventListener("click", enviarFormulario);

formulario.addEventListener("submit", enviarFormulario);


// Evento do botão Cancelar

btnCancelar.addEventListener("click", function (evento) {
    evento.preventDefault();

    formulario.reset();

    declaracao.checked = false;

    campos.forEach(function (campo) {
        removerErro(campo);
    });
});