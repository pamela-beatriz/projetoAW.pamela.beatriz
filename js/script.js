
// =====================================
// PB BEAUTY - JAVASCRIPT
// =====================================

// MENU MOBILE

const botaoMenu = document.querySelector("#menu-mobile");
const navegacao = document.querySelector(".navegacao");

if (botaoMenu && navegacao) {

    botaoMenu.addEventListener("click", function () {

        navegacao.classList.toggle("ativo");

        const aberto = navegacao.classList.contains("ativo");

        botaoMenu.setAttribute("aria-expanded", aberto);
        botaoMenu.textContent = aberto ? "✕" : "☰";

    });

    // Fecha o menu ao clicar em um link

    const linksMenu = navegacao.querySelectorAll("a");

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {

            navegacao.classList.remove("ativo");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.textContent = "☰";

        });

    });

    // Fecha o menu ao clicar fora dele

    document.addEventListener("click", function (evento) {

        const clicouNoMenu = navegacao.contains(evento.target);
        const clicouNoBotao = botaoMenu.contains(evento.target);

        if (!clicouNoMenu && !clicouNoBotao) {

            navegacao.classList.remove("ativo");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.textContent = "☰";

        }

    });

}


// =====================================
// FORMULÁRIO DE AGENDAMENTO
// =====================================

const formulario = document.querySelector("#form-agendamento");

if (formulario) {

    const campoNome = document.querySelector("#nome");
    const campoEmail = document.querySelector("#email");
    const campoTelefone = document.querySelector("#telefone");
    const campoServico = document.querySelector("#servico");
    const campoData = document.querySelector("#data");

    const mensagemSucesso = document.querySelector("#mensagem-sucesso");

    // Impede a escolha de uma data passada

    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    campoData.min = `${ano}-${mes}-${dia}`;


    // Mostra mensagens de erro

    function mostrarErro(campo, mensagem) {

        const elementoErro = document.querySelector(
            "#erro-" + campo.id
        );

        campo.classList.add("campo-invalido");

        if (elementoErro) {
            elementoErro.textContent = mensagem;
        }

    }


    // Limpa mensagens de erro

    function limparErros() {

        const campos = formulario.querySelectorAll("input, select");

        campos.forEach(function (campo) {

            campo.classList.remove("campo-invalido");

            const elementoErro = document.querySelector(
                "#erro-" + campo.id
            );

            if (elementoErro) {
                elementoErro.textContent = "";
            }

        });

    }


    // Verifica os dados antes de enviar

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        limparErros();

        mensagemSucesso.classList.remove("mostrar");

        let formularioValido = true;

        const nome = campoNome.value.trim();
        const email = campoEmail.value.trim();
        const telefone = campoTelefone.value.trim();
        const servico = campoServico.value;

        // Verifica o nome

        if (nome.length < 3) {

            mostrarErro(
                campoNome,
                "Digite seu nome completo."
            );

            formularioValido = false;

        }

        // Verifica o e-mail

        if (!email.includes("@") || !email.includes(".")) {

            mostrarErro(
                campoEmail,
                "Digite um e-mail válido."
            );

            formularioValido = false;

        }

        // Verifica o telefone

        const telefoneNumeros = telefone.replace(/\D/g, "");

        if (telefoneNumeros.length < 10) {

            mostrarErro(
                campoTelefone,
                "Digite um telefone válido."
            );

            formularioValido = false;

        }

        // Verifica o serviço

        if (servico === "") {

            mostrarErro(
                campoServico,
                "Selecione um serviço."
            );

            formularioValido = false;

        }

        // Verifica os campos obrigatórios do navegador

        if (!formulario.checkValidity()) {

            formulario.reportValidity();
            formularioValido = false;

        }

        // Se tudo estiver correto

        if (formularioValido) {

            mensagemSucesso.textContent =
                "Solicitação registrada com sucesso! " +
                "Este é um projeto demonstrativo: nenhum agendamento real foi enviado.";

            mensagemSucesso.classList.add("mostrar");

            mensagemSucesso.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });


    // Confirma antes de limpar o formulário

    formulario.addEventListener("reset", function (evento) {

        const desejaLimpar = confirm(
            "Tem certeza de que deseja limpar todos os campos?"
        );

        if (!desejaLimpar) {

            evento.preventDefault();

        } else {

            mensagemSucesso.classList.remove("mostrar");

            setTimeout(limparErros, 0);

        }

    });

}
