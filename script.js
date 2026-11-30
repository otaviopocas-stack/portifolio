const paginasDoSite = ["index.html", "sobre.html", "hobbies.html", "contato.html"];

const curiosidades = [
  "Já venci o então top 1 do eFootball por 6 a 2.",
  "Jogo basquete pelo time do colégio, com a camisa 11.",
  "Fiquei em 2º lugar entre 12 equipes no Solveathon.",
  "Na 1ª divisão do eFootball, perdi só 2 de 68 partidas.",
  "Este site foi feito só com HTML, CSS e JavaScript."
];

let estatisticasEfootball = {
  vitorias: 60,
  empates: 6,
  derrotas: 2,
  calcularAproveitamento: function () {
    let totalPartidas = this.vitorias + this.empates + this.derrotas;
    return Math.round((this.vitorias / totalPartidas) * 100);
  }
};

let indiceCuriosidade = 0;

function definirAnoAtual() {
  let spanAno = document.getElementById("ano-atual");
  spanAno.textContent = new Date().getFullYear();
}

function marcarLinkAtivo() {
  let paginaAtual = window.location.pathname.split("/").pop();

  if (paginasDoSite.indexOf(paginaAtual) === -1) {
    paginaAtual = "index.html";
  }

  let linksMenu = document.querySelectorAll(".menu-link");
  let i = 0;

  while (i < linksMenu.length) {
    if (linksMenu[i].getAttribute("href") === paginaAtual) {
      linksMenu[i].classList.add("ativo");
    }
    i++;
  }
}

function alternarMenu() {
  let listaMenu = document.getElementById("menu-lista");
  let botaoMenu = document.getElementById("botao-menu");

  listaMenu.classList.toggle("aberto");

  if (listaMenu.classList.contains("aberto")) {
    botaoMenu.textContent = "✕";
  } else {
    botaoMenu.textContent = "☰";
  }
}

function aplicarTema(tema) {
  let botaoTema = document.getElementById("botao-tema");
  document.documentElement.setAttribute("data-tema", tema);

  if (tema === "escuro") {
    botaoTema.textContent = "☀️";
  } else {
    botaoTema.textContent = "🌙";
  }
}

function alternarTema() {
  let temaAtual = document.documentElement.getAttribute("data-tema");
  let novoTema = "escuro";

  if (temaAtual === "escuro") {
    novoTema = "claro";
  }

  aplicarTema(novoTema);
  localStorage.setItem("tema", novoTema);
}

function carregarTemaSalvo() {
  let temaSalvo = localStorage.getItem("tema");

  if (temaSalvo === null) {
    temaSalvo = "escuro";
  }
  aplicarTema(temaSalvo);
}

function voltarAoTopo() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function configurarBotaoTopo() {
  let botaoTopo = document.getElementById("botao-topo");

  window.onscroll = function () {
    if (window.scrollY > 400) {
      botaoTopo.classList.add("visivel");
    } else {
      botaoTopo.classList.remove("visivel");
    }
  };
}

function animarContador(elemento) {
  let valorFinal = Number(elemento.dataset.contador);
  let prefixo = elemento.dataset.prefixo || "";
  let sufixo = elemento.dataset.sufixo || "";
  let valorAtual = 0;
  let passo = Math.ceil(valorFinal / 40);

  let intervalo = setInterval(function () {
    valorAtual += passo;

    if (valorAtual >= valorFinal) {
      valorAtual = valorFinal;
      clearInterval(intervalo);
    }
    elemento.textContent = prefixo + valorAtual + sufixo;
  }, 35);
}

function configurarRevelacaoAoRolar() {
  let elementos = document.querySelectorAll(".revelar, [data-contador], .barra-progresso");

  let observador = new IntersectionObserver(function (entradas) {
    for (let i = 0; i < entradas.length; i++) {
      let alvo = entradas[i].target;

      if (!entradas[i].isIntersecting) {
        continue;
      }

      if (alvo.classList.contains("revelar")) {
        alvo.classList.add("revelado");
      }
      if (alvo.dataset.contador) {
        animarContador(alvo);
      }
      if (alvo.classList.contains("barra-progresso")) {
        alvo.style.width = alvo.dataset.nivel + "%";
      }

      observador.unobserve(alvo);
    }
  }, { threshold: 0.2 });

  for (let i = 0; i < elementos.length; i++) {
    observador.observe(elementos[i]);
  }
}

function mostrarSaudacao() {
  let saudacao = document.getElementById("saudacao");
  if (saudacao === null) return;

  let hora = new Date().getHours();
  let texto;

  if (hora >= 5 && hora < 12) {
    texto = "Bom dia ☀️";
  } else if (hora >= 12 && hora < 18) {
    texto = "Boa tarde 👋";
  } else {
    texto = "Boa noite 🌙";
  }

  saudacao.textContent = texto + ", seja bem-vindo";
  saudacao.dataset.original = saudacao.textContent;
}

function sortearCuriosidade() {
  let novoIndice;

  do {
    novoIndice = Math.floor(Math.random() * curiosidades.length);
  } while (novoIndice === indiceCuriosidade);

  return novoIndice;
}

function mostrarOutraCuriosidade() {
  let texto = document.getElementById("texto-curiosidade");
  if (texto === null) return;

  indiceCuriosidade = sortearCuriosidade();
  texto.textContent = curiosidades[indiceCuriosidade];
}

function mostrarLegendaFoto() {
  let saudacao = document.getElementById("saudacao");
  saudacao.textContent = "Esse sou eu em quadra 🏀";
  saudacao.style.color = "var(--cor-primaria)";
}

function esconderLegendaFoto() {
  let saudacao = document.getElementById("saudacao");
  saudacao.textContent = saudacao.dataset.original;
  saudacao.style.color = "";
}

function calcularPorcentagem(quantidade, total) {
  return Math.round((quantidade / total) * 100);
}

function mostrarEstatisticasEfootball() {
  let campoAproveitamento = document.getElementById("efootball-aproveitamento");
  if (campoAproveitamento === null) return;

  let total = estatisticasEfootball.vitorias + estatisticasEfootball.empates + estatisticasEfootball.derrotas;

  let resultados = [
    { nome: "vitorias", quantidade: estatisticasEfootball.vitorias },
    { nome: "empates", quantidade: estatisticasEfootball.empates },
    { nome: "derrotas", quantidade: estatisticasEfootball.derrotas }
  ];

  for (let i = 0; i < resultados.length; i++) {
    let barra = document.getElementById("barra-" + resultados[i].nome);
    let numero = document.getElementById("qtd-" + resultados[i].nome);

    numero.textContent = resultados[i].quantidade;
    barra.dataset.nivel = calcularPorcentagem(resultados[i].quantidade, total);
  }

  campoAproveitamento.textContent = estatisticasEfootball.calcularAproveitamento() + "%";
  console.log("Partidas na 1ª divisão: " + total);
}

function abrirFoto(figura, evento) {
  if (evento.target.closest("a")) return;

  let imagem = figura.querySelector("img");
  let titulo = figura.querySelector(".galeria-titulo");
  let legenda = figura.querySelector("figcaption");

  document.getElementById("visualizador-imagem").src = imagem.src;
  document.getElementById("visualizador-imagem").alt = imagem.alt;

  document.getElementById("visualizador-legenda").textContent =
    titulo ? titulo.textContent : legenda.textContent;

  document.getElementById("visualizador").showModal();
}

function fecharFoto() {
  document.getElementById("visualizador").close();
}

function fecharAoClicarFora(evento) {
  if (evento.target.id === "visualizador") {
    fecharFoto();
  }
}

function filtrarHobbies(categoria, botaoClicado) {
  let botoes = document.querySelectorAll(".filtro-botao");
  let hobbies = document.querySelectorAll(".hobby");
  let quantidadeVisivel = 0;

  for (let i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("ativo");
  }
  botaoClicado.classList.add("ativo");

  for (let i = 0; i < hobbies.length; i++) {
    let mostrar = categoria === "todos" || hobbies[i].dataset.categoria === categoria;

    if (mostrar) {
      hobbies[i].classList.remove("escondido");
      hobbies[i].classList.remove("aparecendo");
      void hobbies[i].offsetWidth;
      hobbies[i].classList.add("aparecendo");
      quantidadeVisivel++;
    } else {
      hobbies[i].classList.add("escondido");
    }
  }

  let total = document.getElementById("total-hobbies");

  if (categoria === "todos") {
    total.textContent = "Mostrando todos os hobbies";
  } else if (quantidadeVisivel === 1) {
    total.textContent = "Mostrando 1 hobby";
  } else {
    total.textContent = "Mostrando " + quantidadeVisivel + " hobbies";
  }
}

function contarCaracteres() {
  let mensagem = document.getElementById("mensagem");
  let contador = document.getElementById("contador");
  let quantidade = mensagem.value.length;

  contador.textContent = quantidade;

  if (quantidade > 270) {
    contador.style.color = "var(--cor-erro)";
  } else {
    contador.style.color = "";
  }
}

function mostrarComentarioHobby() {
  let hobby = document.getElementById("hobby").value;
  let comentario = document.getElementById("comentario-hobby");

  switch (hobby) {
    case "basquete":
      comentario.textContent = "🏀 Boa! Já viu os vídeos de basquete na página Sobre mim?";
      break;
    case "efootball":
      comentario.textContent = "🎮 Bora jogar uma? Já venci o top 1 por 6 a 2!";
      break;
    case "tecnologia":
      comentario.textContent = "💻 Que legal! Este site inteiro foi feito à mão.";
      break;
    case "nenhum":
      comentario.textContent = "😄 Sem problema, o recado é bem-vindo do mesmo jeito.";
      break;
    default:
      comentario.textContent = "";
  }
}

function mostrarErro(idCampo, mensagem) {
  let campo = document.getElementById(idCampo);
  let spanErro = document.getElementById("erro-" + idCampo);

  spanErro.textContent = mensagem;

  if (mensagem !== "") {
    campo.parentElement.classList.add("erro");
  } else {
    campo.parentElement.classList.remove("erro");
  }
}

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function criarResumoEnvio(dados) {
  let lista = document.createElement("ul");
  lista.className = "resumo-envio";

  for (let i = 0; i < dados.length; i++) {
    let item = document.createElement("li");
    item.textContent = dados[i].rotulo + ": " + dados[i].valor;
    lista.appendChild(item);
  }

  return lista;
}

function enviarFormulario(evento) {
  evento.preventDefault();

  let formulario = document.getElementById("form-contato");
  let alertaSucesso = document.getElementById("alerta-sucesso");

  let nome = document.getElementById("nome").value.trim();
  let email = document.getElementById("email").value.trim();
  let hobby = document.getElementById("hobby");
  let mensagem = document.getElementById("mensagem").value.trim();

  let erros = [];

  formulario.classList.add("enviado");

  if (nome.length < 3) {
    mostrarErro("nome", "Digite seu nome (mínimo 3 letras).");
    erros.push("nome");
  } else {
    mostrarErro("nome", "");
  }

  if (!emailValido(email)) {
    mostrarErro("email", "Digite um e-mail válido.");
    erros.push("email");
  } else {
    mostrarErro("email", "");
  }

  if (mensagem.length < 5) {
    mostrarErro("mensagem", "Escreva um recado com pelo menos 5 caracteres.");
    erros.push("mensagem");
  } else {
    mostrarErro("mensagem", "");
  }

  if (erros.length > 0) {
    alertaSucesso.classList.remove("visivel");
    document.getElementById(erros[0]).focus();
    return;
  }

  let primeiroNome = nome.split(" ")[0];
  let hobbyEscolhido = "Não escolheu";

  if (hobby.value !== "") {
    hobbyEscolhido = hobby.options[hobby.selectedIndex].text;
  }

  alertaSucesso.textContent = "Valeu, " + primeiroNome + "! Recebi seu recado 😄";
  alertaSucesso.appendChild(criarResumoEnvio([
    { rotulo: "Hobby em comum", valor: hobbyEscolhido },
    { rotulo: "Tamanho do recado", valor: mensagem.length + " caracteres" }
  ]));
  alertaSucesso.classList.add("visivel");

  formulario.reset();
  formulario.classList.remove("enviado");
  contarCaracteres();
  mostrarComentarioHobby();
}

function limparFormulario() {
  let camposComErro = document.querySelectorAll(".campo.erro");
  let mensagensErro = document.querySelectorAll(".mensagem-erro");

  for (let i = 0; i < camposComErro.length; i++) {
    camposComErro[i].classList.remove("erro");
  }
  for (let i = 0; i < mensagensErro.length; i++) {
    mensagensErro[i].textContent = "";
  }

  document.getElementById("form-contato").classList.remove("enviado");
  document.getElementById("alerta-sucesso").classList.remove("visivel");
  document.getElementById("contador").textContent = "0";
  document.getElementById("comentario-hobby").textContent = "";
}

function iniciarPagina() {
  carregarTemaSalvo();
  definirAnoAtual();
  marcarLinkAtivo();
  configurarBotaoTopo();

  mostrarSaudacao();
  mostrarEstatisticasEfootball();

  configurarRevelacaoAoRolar();

  console.log("Portfólio carregado: " + document.title);
}
