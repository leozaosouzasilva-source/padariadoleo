// MENU NO CELULA Abre e fecha o menu ao clicar no botão de menu.

const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');

// clicou no botão: abre ou fecha o menu

btnMenu.addEventListener('click', function () {

  // toggle liga a classe "aberto" se não existe e desliga se existeno CSS, .menu.aberto é o que mostra o menu)

  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', aberto);
});

// clicou em um link do menu: fecha o menu

menu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', false);
  });
});



// FILTRO DO CARDÁPIO Mostra só os produtos da categoria escolhida.

const botoesFiltro = document.querySelectorAll('.filtro');
const produtos = document.querySelectorAll('.produto');

botoesFiltro.forEach(function (botao) {
  botao.addEventListener('click', function () {

    // lê o data-categoria do botão clicado

    const categoria = botao.dataset.categoria;

    // troca o botão destacado

    botoesFiltro.forEach(function (b) {
      b.classList.remove('ativo');
    });
    botao.classList.add('ativo');

    // mostra ou esconde cada produto

    produtos.forEach(function (produto) {
      const mostrar = categoria === 'todos' || produto.dataset.categoria === categoria;
      produto.classList.toggle('escondido', !mostrar);
    });
  });
});


// PEDIDO Adicionar, remover, total, contador e salvar no navegador.

const listaPedido = document.getElementById('lista-pedido');
const totalPedido = document.getElementById('total-pedido');
const contador = document.getElementById('contador');
const btnLimpar = document.getElementById('btn-limpar');

// o pedido é uma lista de objetos: { nome, preco, quantidade }  se já existir um pedido salvo no navegador, carrega ele

let pedido = JSON.parse(localStorage.getItem('pedido-padaria')) || [];

function salvarPedido() {
  localStorage.setItem('pedido-padaria', JSON.stringify(pedido));
}

// transforma 6.5 em "R$ 6,50"

function formatarPreco(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}

// desenha o pedido na tela (e atualiza total e contador)

function mostrarPedido() {
  listaPedido.innerHTML = '';
  let total = 0;
  let quantidadeTotal = 0;

  if (pedido.length === 0) {
    listaPedido.innerHTML = '<li class="vazio">Seu pedido está vazio.</li>';
  }

  pedido.forEach(function (item) {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;
    quantidadeTotal += item.quantidade;

    const li = document.createElement('li');
    li.className = 'item-pedido';

    const nome = document.createElement('span');
    nome.className = 'item-pedido__nome';
    nome.textContent = item.quantidade + 'x ' + item.nome;

    const valor = document.createElement('span');
    valor.textContent = formatarPreco(subtotal);

    const remover = document.createElement('button');
    remover.className = 'item-pedido__remover';
    remover.textContent = 'Remover';
    remover.addEventListener('click', function () {
      removerItem(item.nome);
    });

    li.append(nome, valor, remover);
    listaPedido.appendChild(li);
  });

  totalPedido.textContent = formatarPreco(total);
  contador.textContent = quantidadeTotal;
}

function adicionarItem(nome, preco) {

  // procura se o produto já está no pedido

  const existente = pedido.find(function (item) {
    return item.nome === nome;
  });

  if (existente) {
    existente.quantidade++;
  } else {
    pedido.push({ nome: nome, preco: preco, quantidade: 1 });
  }

  salvarPedido();
  mostrarPedido();
}

function removerItem(nome) {
  const item = pedido.find(function (i) {
    return i.nome === nome;
  });

  item.quantidade--;

  // se zerou, tira o item da lista

  if (item.quantidade === 0) {
    pedido = pedido.filter(function (i) {
      return i.nome !== nome;
    });
  }

  salvarPedido();
  mostrarPedido();
}

// botões "Adicionar" dos produtos

document.querySelectorAll('.btn-adicionar').forEach(function (botao) {
  botao.addEventListener('click', function () {
    const produto = botao.closest('.produto');
    const nome = produto.dataset.nome;
    const preco = parseFloat(produto.dataset.preco);
    adicionarItem(nome, preco);
  });
});

// botão "Limpar pedido"

btnLimpar.addEventListener('click', function () {
  pedido = [];
  salvarPedido();
  mostrarPedido();
});

// mostra o pedido salvo assim que a página abre

mostrarPedido();


//FORMULÁRIO DE ENCOMENDA
// Valida os campos e mostra as mensagens de erro e de sucesso.

const form = document.getElementById('form-encomenda');
const msgSucesso = document.getElementById('sucesso-encomenda');

// mostra ou limpa o erro de um campo; devolve verdadeiro se o campo está válido

function validarCampo(id, mensagem, valido) {
  const campo = document.getElementById(id);
  const erro = document.getElementById('erro-' + id);

  campo.classList.toggle('invalido', !valido);
  erro.textContent = valido ? '' : mensagem;

  return valido;
}

// data de hoje no formato AAAA-MM-DD (o mesmo do input type="date")

function dataDeHoje() {
  const hoje = new Date();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  return hoje.getFullYear() + '-' + mes + '-' + dia;
}

// quando clicar em "Enviar encomenda"

form.addEventListener('submit', function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.replace(/\D/g, '');
  const data = document.getElementById('data').value;
  const detalhes = document.getElementById('detalhes').value.trim();

  // roda todas as validações 
  
  const nomeOk = validarCampo(
    'nome',
    'Digite seu nome (mínimo 3 letras).',
    nome.length >= 3
  );
  const telefoneOk = validarCampo(
    'telefone',
    'Informe um telefone com DDD.',
    telefone.length === 10 || telefone.length === 11
  );
  const dataOk = validarCampo(
    'data',
    'Escolha uma data a partir de hoje.',
    data !== '' && data >= dataDeHoje()
  );
  const detalhesOk = validarCampo(
    'detalhes',
    'Descreva o que você precisa (mínimo 10 caracteres).',
    detalhes.length >= 10
  );

  if (nomeOk && telefoneOk && dataOk && detalhesOk) {
    msgSucesso.textContent = 'Obrigado, ' + nome + '! Recebemos sua encomenda.';
    form.reset();
  } else {
    msgSucesso.textContent = '';
  }
});


// TELA DE ABERTURA (SPLASH) Fica na tela ate a pagina carregar, mas nunca menos que 3 segundos (para dar tempo de ver o leao piscar) e nunca mais que 10 segundos.

const splash = document.getElementById('splash');
const TEMPO_MINIMO = 3000;   // 3 segundos
const TEMPO_MAXIMO = 10000;  // 10 segundos

const horaDeInicio = Date.now();
let splashFechada = false;

function fecharSplash() {
  if (splashFechada) return; // evita fechar duas vezes
  splashFechada = true;

  // começa a sumir (o efeito esta no CSS)

  splash.classList.add('splash--saindo');

  // depois que o efeito termina (0,6s), remove a tela do HTML

  setTimeout(function () {
    splash.remove();
  }, 600);
}

// "load" acontece quando a pagina inteira terminou de carregar

window.addEventListener('load', function () {
  const jaPassou = Date.now() - horaDeInicio;
  const falta = Math.max(0, TEMPO_MINIMO - jaPassou);
  setTimeout(fecharSplash, falta);
});

// limite: se a pagina demorar demais, fecha em 10 segundos

setTimeout(fecharSplash, TEMPO_MAXIMO);