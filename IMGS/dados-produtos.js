/* =====================================================
   DADOS DOS PRODUTOS  (compartilhado)
   Usado por: produto.html, carrinho.html e produtos.html
   ===================================================== */

/* ----- Regras de frete ----- */
/*
  Frete por região (valores fictícios, no modelo da Max Titanium).
  gratisAcima = valor mínimo dos produtos para frete grátis
  valor       = frete fixo cobrado abaixo do mínimo
  prazo       = prazo estimado de entrega
*/
const FRETE = {
  padrao: 'DF',
  regioes: {
    DF:    { nome: 'Brasília - DF', gratisAcima: 250, valor: 15.00, prazo: '1 a 3 dias úteis' },
    CO:    { nome: 'Centro-Oeste',  gratisAcima: 250, valor: 24.90, prazo: '2 a 5 dias úteis' },
    SE:    { nome: 'Sudeste',       gratisAcima: 300, valor: 29.90, prazo: '3 a 7 dias úteis' },
    SUL:   { nome: 'Sul',           gratisAcima: 350, valor: 34.90, prazo: '4 a 8 dias úteis' },
    NE:    { nome: 'Nordeste',      gratisAcima: 400, valor: 39.90, prazo: '5 a 10 dias úteis' },
    NORTE: { nome: 'Norte',         gratisAcima: 500, valor: 49.90, prazo: '7 a 12 dias úteis' }
  }
};

/* ----- Produtos ----- */
const PRODUTOS = {

  /* ===================== WHEY ===================== */

  'whey-absolut-900g': {
    nome: 'Whey Protein Absolut 900g',
    ref: 'GS-0001',
    marca: 'Absolut',
    peso: '900 g',
    nota: 4.5,
    precoAntigo: 252.40,
    preco: 199.90,
    parcelas: 12,
    semJuros: true,
    sabores: [
      { nome: 'Baunilha', imagens: ['Whey produtos/absolut-baunilha-900g.webp'] },
      { nome: 'Chocolate', imagens: ['Whey produtos/absolut-baunilha-900g.webp'] }
    ],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Whey Protein' },
      { icone: 'star', texto: 'Diversos sabores' },
      { icone: 'bolt', texto: 'Embalagem de 900 g' }
    ]
  },

  'whey-pro-1kg': {
    nome: 'Whey Protein Pro 1kg',
    ref: 'GS-0002',
    marca: 'Max Titanium',
    peso: '1 kg',
    nota: 4.5,
    precoAntigo: 252.40,
    preco: 180.46,
    parcelas: 12,
    semJuros: true,
    sabores: [
      { nome: 'Chocolate', imagens: ['Whey produtos/max-chocolate-900g.png'] },
      { nome: 'Morango', imagens: ['Whey produtos/max-chocolate-900g.png'] }
    ],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Whey Protein concentrado' },
      { icone: 'star', texto: 'Diversos sabores' },
      { icone: 'bolt', texto: 'Embalagem de 1 kg' }
    ]
  },

  'whey-carnibol-900g': {
    nome: 'Whey Protein Carnibol 900g',
    ref: 'GS-0003',
    marca: 'Carnibol',
    peso: '900 g',
    nota: 4.5,
    precoAntigo: 220.00,
    preco: 179.90,
    parcelas: 3,
    semJuros: true,
    sabores: [
      { nome: 'Chocolate', imagens: ['Whey produtos/carnibol-chocolarte.webp'] },
      { nome: 'Baunilha', imagens: ['Whey produtos/carnibol-chocolarte.webp'] }
    ],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Whey Protein' },
      { icone: 'star', texto: 'Diversos sabores' },
      { icone: 'bolt', texto: 'Embalagem de 900 g' }
    ]
  },

  'whey-dux-900g': {
    nome: 'Whey Protein DUX 900g',
    ref: 'GS-0004',
    marca: 'DUX',
    peso: '900 g',
    nota: 4.5,
    precoAntigo: 350.40,
    preco: 299.54,
    parcelas: 12,
    semJuros: true,
    imagens: ['Whey produtos/DUX.avif'],
    sabores: [
      { nome: 'Baunilha' },
      { nome: 'Chocolate' }
    ],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Whey Protein' },
      { icone: 'bolt', texto: 'Embalagem de 900 g' }
    ]
  },

  'kit-whey-creatina-dux': {
    nome: 'Kit Whey 900g + Creatina 500g',
    ref: 'GS-0005',
    marca: 'DUX',
    peso: null,
    nota: 4.5,
    precoAntigo: 400.00,
    preco: 350.90,
    parcelas: 12,
    semJuros: true,
    imagens: ['Whey produtos/WHEY-CREATINA DUX.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Kit com 2 produtos' }
    ]
  },

  'kit-whey-max-isolado-creatina': {
    nome: 'Kit Whey Max Isolado 900g + Creatina 500g',
    ref: 'GS-0006',
    marca: 'Max Titanium',
    peso: null,
    nota: 4.5,
    precoAntigo: 400.00,
    preco: 350.90,
    parcelas: 12,
    semJuros: true,
    imagens: ['Whey produtos/MAX-KIT-Creatina300-ISOWhey-CHOCOLATE.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Kit com 2 produtos' }
    ]
  },

  'kit-2-whey-dr-peanut-900g': {
    nome: 'Kit 2 Whey Dr. Peanut 900g',
    ref: 'GS-0007',
    marca: 'Dr. Peanut',
    peso: null,
    nota: 4.5,
    precoAntigo: 400.00,
    preco: 350.90,
    parcelas: 12,
    semJuros: true,
    imagens: ['Whey produtos/DRPEANUT-WHEY.jpeg'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Kit com 2 potes' }
    ]
  },

  'whey-dark-900g': {
    nome: 'Whey Protein Dark 900g',
    ref: 'GS-0008',
    marca: null,
    peso: '900 g',
    nota: 4.5,
    precoAntigo: 200.00,
    preco: 180.00,
    parcelas: 12,
    semJuros: true,
    imagens: ['Whey produtos/whey dark.jpg'],
    sabores: [
      { nome: 'Chocolate' },
      { nome: 'Baunilha' }
    ],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Whey Protein' },
      { icone: 'bolt', texto: 'Embalagem de 900 g' }
    ]
  },

  /* ===================== BARRINHAS ===================== */

  'barrinha-integral': {
    nome: 'Barrinha de Proteína Integral',
    ref: 'GS-0013',
    marca: 'Integral',
    peso: null,
    nota: 4.5,
    precoAntigo: 14.90,
    preco: 12.90,
    parcelas: 2,
    semJuros: true,
    imagens: ['BARRINHAS/integral.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Barrinha de proteína' },
      { icone: 'bolt', texto: 'Prática para o dia a dia' }
    ]
  },

  'barrinha-max-chocolates-900g': {
    nome: 'Barrinha de Proteína Max Chocolates 900g',
    ref: 'GS-0014',
    marca: 'Max Titanium',
    peso: '900 g',
    nota: 4.5,
    precoAntigo: 16.40,
    preco: 14.46,
    parcelas: 2,
    semJuros: true,
    imagens: ['BARRINHAS/max-cho-avelã.jpeg'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Barrinha de proteína' },
      { icone: 'star', texto: 'Sabor chocolate com avelã' },
      { icone: 'bolt', texto: 'Embalagem de 900 g' }
    ]
  },

  'barrinha-dark-lab': {
    nome: 'Barrinha de Proteína Dark Lab',
    ref: 'GS-0015',
    marca: 'Dark Lab',
    peso: null,
    nota: 4.5,
    precoAntigo: 17.00,
    preco: 14.90,
    parcelas: 2,
    semJuros: true,
    imagens: ['BARRINHAS/dark-lab.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Barrinha de proteína' },
      { icone: 'bolt', texto: 'Prática para o dia a dia' }
    ]
  },

  'barrinha-probiotica': {
    nome: 'Barrinha de Proteína Probiótica',
    ref: 'GS-0016',
    marca: 'Probiótica',
    peso: null,
    nota: 4.5,
    precoAntigo: 19.90,
    preco: 16.90,
    parcelas: 3,
    semJuros: true,
    imagens: ['BARRINHAS/probiotica.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Barrinha de proteína' },
      { icone: 'bolt', texto: 'Prática para o dia a dia' }
    ]
  },

  'barrinha-dark-lab-90g': {
    nome: 'Barrinha de Proteína Dark Lab 90g',
    ref: 'GS-0017',
    marca: 'Dark Lab',
    peso: '90 g',
    nota: 4.5,
    precoAntigo: 17.00,
    preco: 14.90,
    parcelas: 2,
    semJuros: true,
    imagens: ['BARRINHAS/DARKLAB-90.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Barrinha de proteína' },
      { icone: 'bolt', texto: 'Embalagem de 90 g' }
    ]
  },

  'barrinha-nutrata': {
    nome: 'Barrinha de Proteína Nutrata',
    ref: 'GS-0018',
    marca: 'Nutrata',
    peso: null,
    nota: 4.5,
    precoAntigo: 17.00,
    preco: 14.90,
    parcelas: 2,
    semJuros: true,
    imagens: ['BARRINHAS/nutrata.jpeg'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Barrinha de proteína' },
      { icone: 'bolt', texto: 'Prática para o dia a dia' }
    ]
  },

  /* ===================== CREATINAS ===================== */

  'creatina-darkness-300g': {
    nome: 'Creatina Darkness 300g',
    ref: 'GS-0019',
    marca: 'Darkness',
    peso: '300 g',
    nota: 4.5,
    precoAntigo: 99.90,
    preco: 79.90,
    parcelas: 3,
    semJuros: true,
    imagens: ['produtos creatinas/darkness.jpeg'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Creatina monohidratada' },
      { icone: 'bolt', texto: 'Embalagem de 300 g' }
    ]
  },

  'creatina-soldis-300g': {
    nome: 'Creatina Soldis 300g',
    ref: 'GS-0020',
    marca: 'Soldis',
    peso: '300 g',
    nota: 4.5,
    precoAntigo: 99.90,
    preco: 79.90,
    parcelas: 3,
    semJuros: true,
    imagens: ['produtos creatinas/sold.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Creatina monohidratada' },
      { icone: 'bolt', texto: 'Embalagem de 300 g' }
    ]
  },

  'creatina-growth-300g': {
    nome: 'Creatina Growth 300g',
    ref: 'GS-0021',
    marca: 'Growth',
    peso: '300 g',
    nota: 4.5,
    precoAntigo: 99.90,
    preco: 79.90,
    parcelas: 3,
    semJuros: true,
    imagens: ['produtos creatinas/growth.jpeg'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Creatina monohidratada' },
      { icone: 'bolt', texto: 'Embalagem de 300 g' }
    ]
  },

  'creatina-integralmedica-300g': {
    nome: 'Creatina Integralmédica 300g',
    ref: 'GS-0022',
    marca: 'Integralmédica',
    peso: '300 g',
    nota: 4.5,
    precoAntigo: 99.90,
    preco: 79.90,
    parcelas: 3,
    semJuros: true,
    imagens: ['produtos creatinas/integral.jpeg'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Creatina monohidratada' },
      { icone: 'bolt', texto: 'Embalagem de 300 g' }
    ]
  },

  'creatina-probiotica-300g': {
    nome: 'Creatina Probiótica 300g',
    ref: 'GS-0023',
    marca: 'Probiótica',
    peso: '300 g',
    nota: 4.5,
    precoAntigo: 99.90,
    preco: 79.90,
    parcelas: 3,
    semJuros: true,
    imagens: ['produtos creatinas/probiotica.jpeg'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Creatina monohidratada' },
      { icone: 'bolt', texto: 'Embalagem de 300 g' }
    ]
  },

  'creatina-nutrata-300g': {
    nome: 'Creatina Nutrata 300g',
    ref: 'GS-0024',
    marca: 'Nutrata',
    peso: '300 g',
    nota: 4.5,
    precoAntigo: 99.90,
    preco: 79.90,
    parcelas: 3,
    semJuros: true,
    imagens: ['produtos creatinas/cdux.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Creatina monohidratada' },
      { icone: 'bolt', texto: 'Embalagem de 300 g' }
    ]
  },

  'creatina-max-300g': {
    nome: 'Creatina Max 300g',
    ref: 'GS-0025',
    marca: 'Max Titanium',
    peso: '300 g',
    nota: 4.5,
    precoAntigo: 400.00,
    preco: 350.90,
    parcelas: 12,
    semJuros: true,
    imagens: ['produtos creatinas/max.jpeg'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Creatina monohidratada' },
      { icone: 'bolt', texto: 'Embalagem de 300 g' }
    ]
  },

  /* ===================== TERMOGÊNICOS ===================== */

  'termogenico-black-skull-100': {
    nome: 'Termogênico Black Skull 100 comprimidos',
    ref: 'GS-0010',
    marca: 'Black Skull',
    peso: '100 comprimidos',
    nota: 4.5,
    precoAntigo: 50.00,
    preco: 44.90,
    parcelas: 2,
    semJuros: false,
    imagens: ['Termogenico/BLACK-SKULL.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Termogênico' },
      { icone: 'bolt', texto: '100 comprimidos' }
    ]
  },

  /* ===================== PRÉ-TREINO ===================== */

  'pre-treino-gel-300g': {
    nome: 'Pré-treino Gel 300g',
    ref: 'GS-0011',
    marca: null,
    peso: '300 g',
    nota: 4.5,
    precoAntigo: 60.00,
    preco: 54.90,
    parcelas: 2,
    semJuros: false,
    imagens: ['Pré-treinos/PRE-TREINO-GEL.webp'],
    sabores: [
      { nome: 'Frutas Vermelhas' },
      { nome: 'Uva' }
    ],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Pré-treino' },
      { icone: 'bolt', texto: 'Embalagem de 300 g' }
    ]
  },

  'pre-treino-c4-sache-70g': {
    nome: 'Pré-treino C4 Sache 70g',
    ref: 'GS-0012',
    marca: null,
    peso: '70 g',
    nota: 4.5,
    precoAntigo: 120.00,
    preco: 8.00,
    parcelas: null,
    semJuros: false,
    imagens: ['Pré-treinos/SACHE-C4.webp'],
    sabores: [
      { nome: 'Frutas Vermelhas' },
      { nome: 'Blue Raspberry' }
    ],
    imagensComuns: [],
    destaques: [
      { icone: 'check', texto: 'Pré-treino' },
      { icone: 'bolt', texto: 'Embalagem de 70 g' }
    ]
  },

  /* ===================== OUTROS ===================== */

  'darkbar-90g': {
    nome: 'Darkbar 90g',
    ref: 'GS-0009',
    marca: 'Dark Lab',
    peso: '90 g',
    nota: 4.5,
    precoAntigo: 20.00,
    preco: 17.90,
    parcelas: 2,
    semJuros: false,
    imagens: ['BARRINHAS/DARKLAB-90.webp'],
    imagensComuns: [],
    destaques: [
      { icone: 'bolt', texto: 'Embalagem de 90 g' }
    ]
  }

};
