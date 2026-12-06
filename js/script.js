// Espera o HTML carregar antes de rodar o script
document.addEventListener('DOMContentLoaded', function () {

  // 1. Abrir e fechar menu mobile por classe e fechar ao clicar fora
  const btnMenu = document.getElementById('btn-menu');
  const menu = document.getElementById('menu');

  if (btnMenu && menu) {
    btnMenu.addEventListener('click', function (e) {
      e.stopPropagation();
      menu.classList.toggle('aberto');
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !btnMenu.contains(e.target)) {
        menu.classList.remove('aberto');
      }
    });
  }

  // 2. Confirmar antes de limpar o formulário
  const form = document.getElementById('form-agendamento');
  const btnLimpar = document.getElementById('btn-limpar');

  if (form && btnLimpar) {
    btnLimpar.addEventListener('click', function (e) {
      const querLimpar = confirm('Deseja realmente apagar os dados preenchidos?');
      if (!querLimpar) {
        e.preventDefault();
      } else {
        limparErros();
      }
    });
  }

  // 3 e 4. Validação no submit + animação CSS com classList
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      limparErros();

      let valido = true;

      const nome = document.getElementById('nome');
      const email = document.getElementById('email');
      const senha = document.getElementById('senha');
      const confirmaSenha = document.getElementById('confirma-senha');
      const servico = document.getElementById('servico');

      // Valida nome (mínimo 3 letras)
      if (nome.value.trim().length < 3) {
        mostrarErro(nome, 'erro-nome', 'Digite seu nome completo (mínimo 3 letras).');
        valido = false;
      }

      // Valida e-mail (tem que ter @ e ponto)
      const emailTexto = email.value.trim();
      if (!emailTexto.includes('@') || !emailTexto.includes('.')) {
        mostrarErro(email, 'erro-email', 'Digite um e-mail válido com @.');
        valido = false;
      }

      // Valida senha (mínimo 6 caracteres)
      if (senha.value.trim().length < 6) {
        mostrarErro(senha, 'erro-senha', 'A senha precisa ter pelo menos 6 caracteres.');
        valido = false;
      }

      // Valida se as senhas são iguais
      if (senha.value.trim() !== confirmaSenha.value.trim() || confirmaSenha.value.trim() === '') {
        mostrarErro(confirmaSenha, 'erro-confirma', 'As senhas não estão iguais.');
        valido = false;
      }

      // Valida se escolheu um serviço
      if (servico.value === '') {
        mostrarErro(servico, 'erro-servico', 'Escolha um serviço para agendar.');
        valido = false;
      }

      // Se deu tudo certo, mostra mensagem com animação CSS
      if (valido) {
        const avisoSucesso = document.getElementById('aviso-sucesso');
        avisoSucesso.hidden = false;
        avisoSucesso.classList.add('animar');
        form.reset();
      }
    });
  }

  function mostrarErro(campo, idErro, texto) {
    campo.classList.add('invalido');
    document.getElementById(idErro).textContent = texto;
  }

  function limparErros() {
    const campos = document.querySelectorAll('.invalido');
    for (let i = 0; i < campos.length; i++) {
      campos[i].classList.remove('invalido');
    }

    const mensagens = document.querySelectorAll('.texto-erro');
    for (let i = 0; i < mensagens.length; i++) {
      mensagens[i].textContent = '';
    }

    const avisoSucesso = document.getElementById('aviso-sucesso');
    if (avisoSucesso) {
      avisoSucesso.hidden = true;
      avisoSucesso.classList.remove('animar');
    }
  }
});