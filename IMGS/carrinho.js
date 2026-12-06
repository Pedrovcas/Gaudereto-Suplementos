/* =====================================================
   GAVETA LATERAL DO CARRINHO  (estilo Max Titanium)
   Carregado em todas as páginas, depois de dados-produtos.js.
   Expõe: window.GSCarrinho = { abrir, fechar, adicionar, contar }
   ===================================================== */
(function () {
  "use strict";

  if (window.GSCarrinho) return; // evita inicialização dupla

  var CHAVE = "gs_carrinho";
  var CHAVE_CUPOM = "gs_cupom";
  var CHAVE_CEP = "gs_cep";
  var CHAVE_REGIAO = "gs_regiao";
  var MAX = 10;

  /*
    No Firefox, quando o site é aberto com file://, cada arquivo tem um
    localStorage separado. Para o carrinho não sumir ao ir para o checkout,
    guardamos uma cópia leve no window.name, que acompanha a mesma aba.
    Em http:// nada disso é usado.
  */
  var ARQUIVO_LOCAL = window.location.protocol === "file:";
  var CHAVE_PONTE = "GS_FILE_STORE:";
  var CHAVES_PONTE = [CHAVE, CHAVE_CUPOM, CHAVE_CEP, CHAVE_REGIAO];

  function lerPonte() {
    if (!ARQUIVO_LOCAL) return null;
    var nome = String(window.name || "");
    if (nome.indexOf(CHAVE_PONTE) !== 0) return null;
    try {
      var dados = JSON.parse(nome.slice(CHAVE_PONTE.length));
      return (dados && typeof dados === "object") ? dados : null;
    } catch (e) { return null; }
  }

  function salvarPonte(chave, valor) {
    if (!ARQUIVO_LOCAL) return;
    var dados = lerPonte() || {};
    if (valor === null || typeof valor === "undefined") delete dados[chave];
    else dados[chave] = String(valor);
    try { window.name = CHAVE_PONTE + JSON.stringify(dados); } catch (e) {}
  }

  function restaurarPonte() {
    if (!ARQUIVO_LOCAL) return;
    var dados = lerPonte();
    if (!dados) return;
    if (typeof dados[CHAVE] === "string") {
      try {
        var arr = JSON.parse(dados[CHAVE]);
        if (Array.isArray(arr)) memoriaCarrinho = normalizar(arr);
      } catch (e) {}
    }
    CHAVES_PONTE.forEach(function (chave) {
      if (typeof dados[chave] === "string") {
        try { localStorage.setItem(chave, dados[chave]); } catch (e) {}
      }
    });
  }

  /*
    Segunda rede de segurança: o carrinho também pode viajar na própria URL
    (hash), principalmente quando o navegador não mantém o window.name.
    O hash não é enviado para servidor nenhum e é removido depois da leitura.
  */
  var HASH_CARRINHO = "#gs-carrinho=";

  function lerCarrinhoDoHash() {
    var h = String(window.location.hash || "");
    if (h.indexOf(HASH_CARRINHO) !== 0) return null;
    try {
      var arr = JSON.parse(decodeURIComponent(h.slice(HASH_CARRINHO.length)));
      return Array.isArray(arr) ? arr : null;
    } catch (e) { return null; }
  }

  function limparHashCarrinho() {
    if (String(window.location.hash || "").indexOf(HASH_CARRINHO) !== 0) return;
    var limpo = window.location.pathname + window.location.search;
    try { window.history.replaceState(null, "", limpo); }
    catch (e) { try { window.location.hash = ""; } catch (e2) {} }
  }

  function urlComCarrinho(destino) {
    var base = String(destino || "").split("#")[0];
    if (!ARQUIVO_LOCAL) return base;
    var arr = normalizar(ler());
    if (!arr.length) return base;
    return base + HASH_CARRINHO + encodeURIComponent(JSON.stringify(arr));
  }

  function atualizarLinksCarrinho() {
    var links = document.querySelectorAll('a[href^="carrinho.html"]');
    var url = urlComCarrinho("carrinho.html");
    Array.prototype.forEach.call(links, function (a) {
      a.setAttribute("href", url);
    });
  }

  /* cupons de demonstração (código -> desconto) */
  var CUPONS = {
    "GS10": 0.10,
    "BEMVINDO": 0.05
  };

  /* dados compartilhados (podem não existir em alguma página) */
  var PROD = (typeof PRODUTOS !== "undefined") ? PRODUTOS : {};
  var FRE = (typeof FRETE !== "undefined" && FRETE.regioes) ? FRETE : {
    padrao: "DF",
    regioes: {
      DF:    { nome: "Brasília - DF", gratisAcima: 250, valor: 15.00, prazo: "1 a 3 dias úteis" },
      CO:    { nome: "Centro-Oeste",  gratisAcima: 250, valor: 24.90, prazo: "2 a 5 dias úteis" },
      SE:    { nome: "Sudeste",       gratisAcima: 300, valor: 29.90, prazo: "3 a 7 dias úteis" },
      SUL:   { nome: "Sul",           gratisAcima: 350, valor: 34.90, prazo: "4 a 8 dias úteis" },
      NE:    { nome: "Nordeste",      gratisAcima: 400, valor: 39.90, prazo: "5 a 10 dias úteis" },
      NORTE: { nome: "Norte",         gratisAcima: 500, valor: 49.90, prazo: "7 a 12 dias úteis" }
    }
  };

  var overlay, drawer, corpo, rodape, contador;
  var memoriaCarrinho = null;
  var storageDisponivel = null;

  function storageOk() {
    if (storageDisponivel !== null) return storageDisponivel;
    try {
      localStorage.setItem("__gs_teste__", "1");
      localStorage.removeItem("__gs_teste__");
      storageDisponivel = true;
    } catch (e) {
      storageDisponivel = false;
    }
    return storageDisponivel;
  }

  restaurarPonte();

  var carrinhoDoHash = lerCarrinhoDoHash();
  if (carrinhoDoHash) {
    var itensHash = normalizar(carrinhoDoHash);
    var textoHash = JSON.stringify(itensHash);
    memoriaCarrinho = itensHash;
    try { localStorage.setItem(CHAVE, textoHash); } catch (e) {}
    salvarPonte(CHAVE, textoHash);
    limparHashCarrinho();
  }

  /* ---------- utilidades ---------- */
  function ler() {
    if (storageOk()) {
      try {
        var a = JSON.parse(localStorage.getItem(CHAVE));
        return Array.isArray(a) ? a : [];
      } catch (e) { return []; }
    }
    if (Array.isArray(memoriaCarrinho)) return memoriaCarrinho.slice();
    return [];
  }

  function brl(v) {
    return Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function formatarCep(cep) {
    var d = String(cep || "").replace(/\D/g, "").slice(0, 8);
    return d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d;
  }

  function lerCep() {
    try { return String(localStorage.getItem(CHAVE_CEP) || "").replace(/\D/g, "").slice(0, 8); }
    catch (e) { return ""; }
  }

  function salvarCep(cep) {
    try {
      if (cep) {
        localStorage.setItem(CHAVE_CEP, cep);
        var r = regiaoDoCep(cep);
        if (FRE.regioes[r]) localStorage.setItem(CHAVE_REGIAO, r);
        salvarPonte(CHAVE_CEP, cep);
        salvarPonte(CHAVE_REGIAO, r);
      } else {
        localStorage.removeItem(CHAVE_CEP);
        salvarPonte(CHAVE_CEP, null);
      }
    } catch (e) {}
    sincronizarSelectRegiao();
  }

  function lerRegiaoSalva() {
    try {
      var r = localStorage.getItem(CHAVE_REGIAO);
      return (r && FRE.regioes[r]) ? r : "";
    } catch (e) { return ""; }
  }

  function salvarRegiaoSalva(regiao) {
    try {
      if (regiao && FRE.regioes[regiao]) localStorage.setItem(CHAVE_REGIAO, regiao);
      else localStorage.removeItem(CHAVE_REGIAO);
    } catch (e) {}
    salvarPonte(CHAVE_REGIAO, (regiao && FRE.regioes[regiao]) ? regiao : null);
  }

  /* CEP informado tem prioridade; senão usa a região escolhida no topo */
  function regiaoAtual() {
    var cep = lerCep();
    if (cep) return regiaoDoCep(cep);
    return lerRegiaoSalva() || FRE.padrao || "DF";
  }

  /*
    Descobre a região de entrega a partir do CEP (faixas dos Correios).
    Retorna a chave usada em FRE.regioes: DF, CO, SE, SUL, NE ou NORTE.
  */
  function regiaoDoCep(cep) {
    var d = String(cep || "").replace(/\D/g, "").slice(0, 8);
    if (d.length !== 8) return FRE.padrao || "DF";

    var n = parseInt(d.slice(0, 5), 10);   // 70000, 01000...
    var p2 = parseInt(d.slice(0, 2), 10);  // 70, 01...

    /* Brasília / Distrito Federal */
    if ((n >= 70000 && n <= 72799) || (n >= 73000 && n <= 73699)) return "DF";

    /* Goiás / Mato Grosso / Mato Grosso do Sul -> Centro-Oeste */
    if ((n >= 72800 && n <= 72999) || (n >= 73700 && n <= 76799)) return "CO";
    if (p2 === 78 || p2 === 79) return "CO";

    /* Rondônia, Acre, Amazonas, Roraima, Pará, Amapá, Tocantins -> Norte */
    if (n >= 76800 && n <= 76999) return "NORTE";
    if (p2 >= 66 && p2 <= 69) return "NORTE";
    if (p2 === 77) return "NORTE";

    /* São Paulo, Rio de Janeiro, Espírito Santo, Minas Gerais -> Sudeste */
    if (p2 >= 1 && p2 <= 39) return "SE";

    /* Bahia, Sergipe, Pernambuco, Alagoas, Paraíba, Rio Grande do Norte,
       Ceará, Piauí, Maranhão -> Nordeste */
    if (p2 >= 40 && p2 <= 65) return "NE";

    /* Paraná, Santa Catarina, Rio Grande do Sul -> Sul */
    if (p2 >= 80 && p2 <= 99) return "SUL";

    return FRE.padrao || "DF";
  }

  function dadosRegiao(regiao) {
    var padrao = FRE.regioes[FRE.padrao] || FRE.regioes.DF || {
      nome: "Brasília - DF", gratisAcima: 250, valor: 15, prazo: "1 a 3 dias úteis"
    };
    return (FRE.regioes && FRE.regioes[regiao]) || padrao;
  }

  function prazoFrete(regiao) {
    return dadosRegiao(regiao).prazo || "1 a 3 dias úteis";
  }

  function nomeRegiao(regiao) {
    return dadosRegiao(regiao).nome || "Brasília - DF";
  }

  function ondeEntrega(regiao) {
    return regiao === "DF" ? "em Brasília - DF" : "na região " + nomeRegiao(regiao);
  }

  function sincronizarSelectRegiao(regiao) {
    var sel = document.querySelector(".region-select");
    if (!sel) return;
    var valor = regiao || regiaoAtual();
    if (FRE.regioes[valor]) sel.value = valor;
  }

  function aplicarRegiao(regiao) {
    if (!FRE.regioes[regiao]) return;
    salvarRegiaoSalva(regiao);
    salvarCep("");                 // a escolha manual substitui o CEP
    sincronizarSelectRegiao(regiao);
    atualizarBarraFrete();
    render();
    document.dispatchEvent(new CustomEvent("gs:regiao", { detail: { regiao: regiao } }));
  }

  function normalizar(arr) {
    return (arr || []).filter(function (i) {
      return i && PROD[i.id] && Number(i.qtd) > 0;
    }).map(function (i) {
      i.qtd = Math.min(MAX, Math.max(1, Math.round(Number(i.qtd))));
      i.sabor = i.sabor || null;
      return i;
    });
  }

  function contar() {
    return normalizar(ler()).reduce(function (t, i) { return t + i.qtd; }, 0);
  }

  function imagem(p, sabor) {
    if (sabor && p.sabores) {
      var s = p.sabores.filter(function (x) { return x.nome === sabor; })[0];
      if (s && s.imagens && s.imagens.length) return s.imagens[0];
    }
    if (p.imagens && p.imagens.length) return p.imagens[0];
    if (p.sabores && p.sabores.length && p.sabores[0].imagens && p.sabores[0].imagens.length) return p.sabores[0].imagens[0];
    return "IMGS/logoGS.png";
  }

  /* ---------- cupom ---------- */
  function lerCupom() {
    try {
      var c = JSON.parse(localStorage.getItem(CHAVE_CUPOM));
      if (c && c.codigo && CUPONS[c.codigo]) return c;
    } catch (e) {}
    return null;
  }

  function salvarCupom(c) {
    try {
      if (c) {
        localStorage.setItem(CHAVE_CUPOM, JSON.stringify(c));
        salvarPonte(CHAVE_CUPOM, JSON.stringify(c));
      } else {
        localStorage.removeItem(CHAVE_CUPOM);
        salvarPonte(CHAVE_CUPOM, null);
      }
    } catch (e) {}
    atualizarBarraFrete();
  }

  /* ---------- cálculos ---------- */
  function calcular(carrinho) {
    var totalList = 0, totalVenda = 0, nProdutos = 0;

    carrinho.forEach(function (i) {
      var p = PROD[i.id];
      var de = Number(p.precoAntigo) || Number(p.preco);
      totalList += de * i.qtd;
      totalVenda += Number(p.preco) * i.qtd;
      nProdutos += i.qtd;
    });

    var cupom = lerCupom();
    var cupomValor = cupom ? totalVenda * CUPONS[cupom.codigo] : 0;
    var descontoProduto = totalList - totalVenda;
    var valorProdutos = totalVenda - cupomValor;

    var cep = lerCep();
    var regiao = regiaoAtual();
    var dados = dadosRegiao(regiao);
    var freteBase = Number(dados.valor) || 15;
    var gratisAcima = Number(dados.gratisAcima) || 250;
    var frete = valorProdutos >= gratisAcima ? 0 : freteBase;
    var total = valorProdutos + frete;
    var pix = total * 0.95;

    return {
      totalList: totalList,
      totalVenda: totalVenda,
      nProdutos: nProdutos,
      cupom: cupom,
      cupomValor: cupomValor,
      descontoProduto: descontoProduto,
      descontoTotal: descontoProduto + cupomValor,
      valorProdutos: valorProdutos,
      cep: cep,
      regiao: regiao,
      regiaoNome: dados.nome,
      gratisAcima: gratisAcima,
      freteBase: freteBase,
      frete: frete,
      prazo: prazoFrete(regiao),
      total: total,
      pix: pix
    };
  }

  /* ---------- persistência + selo do cabeçalho ---------- */
  function salvar(arr) {
    arr = normalizar(arr);
    memoriaCarrinho = arr;
    var texto = JSON.stringify(arr);
    try { localStorage.setItem(CHAVE, texto); } catch (e) {}
    salvarPonte(CHAVE, texto);
    atualizarBadge();
    atualizarLinksCarrinho();
    atualizarBarraFrete();
    document.dispatchEvent(new CustomEvent("gs:carrinho", { detail: { itens: arr } }));
    return arr;
  }

  function atualizarBarraFrete() {
    var alvo = document.querySelector(".announce-bar h3 span") || document.querySelector(".announce-bar h3");
    if (!alvo) return;

    var t = calcular(ler());
    var falta = t.gratisAcima - t.valorProdutos;

    if (t.nProdutos > 0 && falta <= 0) {
      alvo.textContent = "🚚 Você ganhou FRETE GRÁTIS!";
    } else if (t.nProdutos > 0) {
      alvo.textContent = "🚚 Adicione " + brl(falta) + " para FRETE GRÁTIS";
    } else {
      alvo.textContent = "🚚 Frete grátis em compras acima de " + brl(t.gratisAcima) + " (" + t.regiaoNome + ")";
    }
  }

  function atualizarBadge() {
    var link = document.querySelector('.header-icons a[href^="carrinho.html"]');
    if (!link) return;
    var badge = link.querySelector(".cart-badge");
    var total = contar();

    if (!total) {
      if (badge) badge.parentNode.removeChild(badge);
      return;
    }
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "cart-badge";
      link.appendChild(badge);
    }
    badge.textContent = total > 99 ? "99+" : String(total);
    badge.setAttribute("aria-label", total + " itens no carrinho");
  }

  /* ---------- montagem da gaveta ---------- */
  function montar() {
    if (document.getElementById("gs-cart-drawer")) {
      overlay = document.getElementById("gs-cart-overlay");
      drawer = document.getElementById("gs-cart-drawer");
      corpo = document.getElementById("gs-cart-corpo");
      rodape = document.getElementById("gs-cart-rodape");
      contador = document.getElementById("gs-cart-count");
      return;
    }

    overlay = document.createElement("div");
    overlay.className = "gs-cart-overlay";
    overlay.id = "gs-cart-overlay";

    drawer = document.createElement("aside");
    drawer.className = "gs-cart-drawer";
    drawer.id = "gs-cart-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-label", "Carrinho de compras");
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML =
      '<div class="gs-cart-topo">' +
        '<h2>Meu carrinho <span class="gs-cart-count" id="gs-cart-count"></span></h2>' +
        '<button type="button" class="gs-cart-fechar" data-acao="fechar" aria-label="Fechar carrinho">&times;</button>' +
      '</div>' +
      '<div class="gs-cart-corpo" id="gs-cart-corpo"></div>' +
      '<div class="gs-cart-rodape" id="gs-cart-rodape"></div>';

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    corpo = document.getElementById("gs-cart-corpo");
    rodape = document.getElementById("gs-cart-rodape");
    contador = document.getElementById("gs-cart-count");

    overlay.addEventListener("click", fechar);

    drawer.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-acao]") : null;
      if (!btn) return;
      var acao = btn.getAttribute("data-acao");

      if (acao === "fechar") { fechar(); return; }
      if (acao === "finalizar") { finalizar(); return; }
      if (acao === "remover-cupom") { salvarCupom(null); render(); return; }
      if (acao === "aplicar-cupom") {
        aplicarCupom(document.getElementById("gs-cart-cupom"));
        return;
      }

      var i = Number(btn.getAttribute("data-i"));
      var arr = normalizar(ler());
      if (!arr[i]) return;

      if (acao === "mais") arr[i].qtd = Math.min(MAX, arr[i].qtd + 1);
      if (acao === "menos") arr[i].qtd = Math.max(1, arr[i].qtd - 1);
      if (acao === "remover") arr.splice(i, 1);

      salvar(arr);
      render();
    });

    drawer.addEventListener("input", function (e) {
      if (e.target && e.target.id === "gs-cart-cep") {
        var d = e.target.value.replace(/\D/g, "").slice(0, 8);
        e.target.value = d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d;
      }
    });

    drawer.addEventListener("submit", function (e) {
      if (!e.target) return;

      if (e.target.id === "gs-cart-cep-form") {
        e.preventDefault();
        validarCep();
        return;
      }

      if (e.target.id === "gs-cart-cupom-form") {
        e.preventDefault();
        aplicarCupom(document.getElementById("gs-cart-cupom"));
        return;
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fechar();
    });

    /* clique no carrinho do cabeçalho abre a gaveta
       (na página completa do carrinho, deixa navegar normalmente) */
    var linkCarrinho = document.querySelector('.header-icons a[href^="carrinho.html"]');
    var paginaCompleta = document.getElementById("cart-itens") || document.getElementById("checkout-form");
    if (linkCarrinho && !paginaCompleta) {
      linkCarrinho.addEventListener("click", function (e) {
        e.preventDefault();
        abrir();
      });
    }
  }

  function aplicarCupom(input) {
    var msg = document.getElementById("gs-cart-cupom-msg");
    var codigo = input ? String(input.value || "").trim().toUpperCase() : "";
    if (msg) msg.className = "gs-cart-cupom-msg";

    if (!codigo) {
      if (msg) { msg.classList.add("erro"); msg.textContent = "Digite um cupom."; }
      return;
    }
    if (!CUPONS[codigo]) {
      if (msg) { msg.classList.add("erro"); msg.textContent = "Cupom inválido."; }
      return;
    }

    salvarCupom({ codigo: codigo });
    render();

    var novo = document.getElementById("gs-cart-cupom-msg");
    if (novo) novo.textContent = "Cupom " + codigo + " aplicado (" + Math.round(CUPONS[codigo] * 100) + "% de desconto).";
  }

  function validarCep() {
    var input = document.getElementById("gs-cart-cep");
    var msg = document.getElementById("gs-cart-cep-msg");
    var cep = input.value.replace(/\D/g, "");
    msg.className = "gs-cart-cep-msg";

    if (cep.length !== 8) {
      msg.classList.add("erro");
      msg.textContent = "Digite um CEP com 8 números.";
      return;
    }

    salvarCep(cep);
    render();
    atualizarBarraFrete();
  }

  /* ---------- render ---------- */
  function itemHtml(item, i) {
    var p = PROD[item.id];
    var img = imagem(p, item.sabor);
    var link = "produto.html?id=" + encodeURIComponent(item.id);
    var antigo = Number(p.precoAntigo) || 0;
    var atual = Number(p.preco);

    return '<div class="gs-cart-item">' +
      '<div class="gs-cart-item-topo">' +
        '<a class="gs-cart-item-img" href="' + link + '"><img src="' + img + '" alt="' + esc(p.nome) + '"></a>' +
        '<div class="gs-cart-item-info">' +
          '<a class="gs-cart-item-nome" href="' + link + '">' + esc(p.nome) + '</a>' +
          (item.sabor ? '<span class="gs-cart-item-sabor">Sabor: ' + esc(item.sabor) + '</span>' : '') +
          '<div class="gs-cart-item-precos">' +
            (antigo > atual ? '<span class="gs-cart-item-antigo">' + brl(antigo) + '</span>' : '') +
            '<span class="gs-cart-item-atual">' + brl(atual) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gs-cart-item-acoes">' +
        '<button type="button" class="gs-cart-remove" data-acao="remover" data-i="' + i + '">' +
          '<span class="gs-cart-remove-x" aria-hidden="true">&times;</span> Remover' +
        '</button>' +
        '<div class="gs-cart-qtd">' +
          '<button type="button" data-acao="menos" data-i="' + i + '" aria-label="Diminuir">&minus;</button>' +
          '<span>' + item.qtd + '</span>' +
          '<button type="button" data-acao="mais" data-i="' + i + '" aria-label="Aumentar">+</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function rodapeHtml(t) {
    var cupom = t.cupom;
    var cupomMsg = cupom
      ? 'Cupom ' + esc(cupom.codigo) + ' aplicado (' + Math.round(CUPONS[cupom.codigo] * 100) + '% off). ' +
        '<button type="button" data-acao="remover-cupom">remover</button>'
      : '';

    var mostrarRegiao = !!t.cep || t.regiao !== (FRE.padrao || "DF");

    var cepMsg = "";
    if (t.cep) {
      var freteTxt = t.frete === 0 ? "Frete grátis" : "Frete: " + brl(t.frete);
      cepMsg = "Entregamos " + ondeEntrega(t.regiao) + "! " + freteTxt +
        " · Prazo: " + t.prazo + " · Frete grátis a partir de " + brl(t.gratisAcima) + ".";
    } else if (mostrarRegiao) {
      cepMsg = "Região selecionada: " + t.regiaoNome + " · Prazo: " + t.prazo +
        " · Frete grátis a partir de " + brl(t.gratisAcima) + ".";
    }

    return '<div class="gs-cart-cupom">' +
        '<form id="gs-cart-cupom-form" class="gs-cart-cupom-form" novalidate>' +
          '<span class="gs-cart-cupom-label">Cupom:</span>' +
          '<input id="gs-cart-cupom" type="text" placeholder="Digite aqui" autocomplete="off" value="' + (cupom ? esc(cupom.codigo) : '') + '">' +
          '<button type="submit">ok</button>' +
        '</form>' +
        '<p class="gs-cart-cupom-msg" id="gs-cart-cupom-msg">' + cupomMsg + '</p>' +
      '</div>' +
      '<div class="gs-cart-linha"><span>Sub total (' + t.nProdutos + (t.nProdutos === 1 ? ' produto' : ' produtos') + ')</span><strong>' + brl(t.totalList) + '</strong></div>' +
      '<div class="gs-cart-linha gs-cart-desconto"><span>Desconto</span><strong>' + brl(t.descontoTotal) + '</strong></div>' +
      '<form class="gs-cart-cep" id="gs-cart-cep-form" novalidate>' +
        '<label for="gs-cart-cep">Calcular frete</label>' +
        '<div class="gs-cart-cep-campo">' +
          '<input type="text" id="gs-cart-cep" inputmode="numeric" maxlength="9" placeholder="00000-000" autocomplete="postal-code" value="' + (t.cep ? formatarCep(t.cep) : '') + '">' +
          '<button type="submit">Calcular</button>' +
        '</div>' +
        '<p class="gs-cart-cep-msg" id="gs-cart-cep-msg" role="status">' + cepMsg + '</p>' +
      '</form>' +
      '<div class="gs-cart-linha"><span>Frete' + (mostrarRegiao ? ' (' + t.regiaoNome + ')' : '') + '</span><strong>' + (t.frete === 0 ? "Grátis" : brl(t.frete)) + '</strong></div>' +
      '<div class="gs-cart-linha gs-cart-total"><span>Total</span><strong>' + brl(t.total) + '</strong></div>' +
      '<p class="gs-cart-pix">ou <strong>' + brl(t.pix) + '</strong> à vista no Pix</p>' +
      '<button type="button" class="gs-cart-finalizar" data-acao="finalizar">FINALIZAR COMPRA</button>' +
      '<a href="' + urlComCarrinho("carrinho.html") + '" class="gs-cart-ver">Ver carrinho completo</a>' +
      '<p class="gs-cart-obs">Frete grátis acima de ' + brl(t.gratisAcima) + ' · ' + esc(t.regiaoNome) + '. Informe o CEP para ver o valor da sua região.</p>';
  }

  function render() {
    var carrinho = normalizar(ler());
    var total = carrinho.reduce(function (t, i) { return t + i.qtd; }, 0);

    if (contador) contador.textContent = total ? "(" + total + ")" : "";

    if (!carrinho.length) {
      corpo.innerHTML =
        '<div class="gs-cart-vazio">' +
          '<p>Seu carrinho está vazio.</p>' +
          '<button type="button" class="gs-cart-continuar-btn" data-acao="fechar">Continuar comprando</button>' +
        '</div>';
      rodape.innerHTML = "";
      return;
    }

    var t = calcular(carrinho);

    corpo.innerHTML = carrinho.map(itemHtml).join("");
    rodape.innerHTML = rodapeHtml(t);
  }

  /* ---------- finalizar ---------- */
  function finalizar() {
    if (!normalizar(ler()).length) return;
    window.location.href = urlComCarrinho("checkout.html");
  }

  /* ---------- abrir / fechar ---------- */
  function abrir() {
    render();
    overlay.classList.add("aberta");
    drawer.classList.add("aberta");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("gs-cart-travado");
  }

  function fechar() {
    overlay.classList.remove("aberta");
    drawer.classList.remove("aberta");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gs-cart-travado");
  }

  /* ---------- API pública ---------- */
  window.GSCarrinho = {
    abrir: abrir,
    fechar: fechar,
    contar: contar,
    calcular: calcular,
    lerItens: function () { return normalizar(ler()); },
    limpar: function () { salvar([]); salvarCupom(null); },
    CUPONS: CUPONS,
    lerCupom: lerCupom,
    salvarCupom: salvarCupom,
    lerCep: lerCep,
    salvarCep: salvarCep,
    regiaoDoCep: regiaoDoCep,
    dadosRegiao: dadosRegiao,
    regiaoAtual: regiaoAtual,
    regioes: FRE.regioes,
    atualizarBarraFrete: atualizarBarraFrete,
    urlCarrinho: function () { return urlComCarrinho("carrinho.html"); },
    urlCheckout: function () { return urlComCarrinho("checkout.html"); },
    definir: function (arr) { return salvar(arr); },
    adicionar: function (id, sabor, qtd) {
      if (!PROD[id]) return contar();
      var arr = normalizar(ler());
      sabor = sabor || null;
      var item = arr.filter(function (i) { return i.id === id && i.sabor === sabor; })[0];
      if (item) item.qtd = Math.min(MAX, item.qtd + Math.max(1, Number(qtd) || 1));
      else arr.push({ id: id, sabor: sabor, qtd: Math.min(MAX, Math.max(1, Number(qtd) || 1)) });
      salvar(arr);
      abrir();
      return contar();
    }
  };

  /* ---------- inicialização ---------- */
  function iniciar() {
    montar();
    atualizarBadge();
    atualizarLinksCarrinho();
    sincronizarSelectRegiao();

    var sel = document.querySelector(".region-select");
    if (sel) {
      sel.addEventListener("change", function () {
        aplicarRegiao(sel.value);
      });
    }

    atualizarBarraFrete();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
