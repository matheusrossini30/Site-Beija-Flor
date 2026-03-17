// Seleciona o formulário
const form = document.querySelector('.contact-form form');

// Função para validar email
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Função para validar telefone (apenas números, opcional)
function validarTelefone(tel) {
  if (tel.trim() === '') return true; // campo opcional
  const regex = /^\d{8,15}$/; // entre 8 e 15 dígitos
  return regex.test(tel.replace(/\D/g, '')); // remove não-dígitos
}

// Seu número do WhatsApp (sem +, parênteses ou traços)
const meuWhatsapp = "555198174179"; // exemplo: Brasil (55), DDD 51, número 998174179

// Evento de envio do formulário
form.addEventListener('submit', function(e) {
  e.preventDefault(); // previne envio padrão

  // Campos
  const nome = form.querySelector('input[placeholder="Seu nome"]').value.trim();
  const empresa = form.querySelector('input[placeholder="Nome da empresa"]').value.trim();
  const email = form.querySelector('input[placeholder="Email"]').value.trim();
  const telefone = form.querySelector('input[placeholder="Telefone"]').value.trim();
  const mensagem = form.querySelector('textarea').value.trim();

  // Remove mensagens de erro antigas
  const errosExistentes = form.querySelectorAll('.erro-validacao');
  errosExistentes.forEach(e => e.remove());

  let valido = true;

  // Validação Nome
  if (nome.length < 3) {
    const erro = document.createElement('div');
    erro.classList.add('erro-validacao');
    erro.textContent = 'Por favor, informe seu nome (mínimo 3 caracteres).';
    form.querySelector('input[placeholder="Seu nome"]').after(erro);
    valido = false;
  }

  // Validação Email
  if (!validarEmail(email)) {
    const erro = document.createElement('div');
    erro.classList.add('erro-validacao');
    erro.textContent = 'Por favor, informe um email válido.';
    form.querySelector('input[placeholder="Email"]').after(erro);
    valido = false;
  }

  // Validação Telefone
  if (!validarTelefone(telefone)) {
    const erro = document.createElement('div');
    erro.classList.add('erro-validacao');
    erro.textContent = 'Telefone inválido. Use apenas números (8 a 15 dígitos).';
    form.querySelector('input[placeholder="Telefone"]').after(erro);
    valido = false;
  }

  // Validação Mensagem (opcional, max 500 caracteres)
  if (mensagem.length > 500) {
    const erro = document.createElement('div');
    erro.classList.add('erro-validacao');
    erro.textContent = 'Mensagem muito longa (máx 500 caracteres).';
    form.querySelector('textarea').after(erro);
    valido = false;
  }

  if (valido) {
    // Monta mensagem para WhatsApp
    let texto = `Olá, meu nome é ${nome}.\n`;
    if(empresa) texto += `Empresa: ${empresa}\n`;
    texto += `Email: ${email}\n`;
    if(telefone) texto += `Telefone: ${telefone}\n`;
    if(mensagem) texto += `Mensagem: ${mensagem}`;

    // Codifica a mensagem
    const mensagemCodificada = encodeURIComponent(texto);

    // Abre WhatsApp
    window.open(`https://wa.me/${meuWhatsapp}?text=${mensagemCodificada}`, '_blank');
    
    // Opcional: limpa formulário
    form.reset();
  }
});