# Gaudereto Suplementos

Loja virtual estática de suplementos, feita em HTML, CSS e JavaScript puro (sem frameworks e sem etapa de build).

## Como rodar o projeto

O jeito mais confiável é abrir por um servidor local, porque assim o carrinho, o login e os pedidos funcionam igual entre todas as páginas.

```bash
# dentro da pasta do projeto
python3 -m http.server 8126
```

Depois abra: <http://localhost:8126/index.html>

> Também é possível abrir o `index.html` com dois cliques (`file://`), mas alguns navegadores isolam o armazenamento de cada arquivo. Nesse modo, o carrinho viaja pela URL para não se perder entre as páginas.

## Páginas

| Arquivo | Descrição |
| --- | --- |
| `index.html` | Página inicial |
| `produtos.html` | Catálogo com busca, filtros e mega menu |
| `produto.html?id=...` | Detalhe do produto, sabores e adicionar ao carrinho |
| `whey.html` | Categoria de whey protein |
| `creatina.html` | Categoria de creatina |
| `pre-treino.html` | Categoria de pré-treino |
| `barrinha.html` | Categoria de barrinhas |
| `carrinho.html` | Carrinho completo |
| `checkout.html` | Finalização de compra simulada |
| `login.html` | Login e cadastro (front-end) |
| `minha-conta.html` | Dados do cliente e histórico de pedidos |
| `politica-de-frete.html` | Política e simulador de frete |

## Funcionalidades

- Header, barra de informações, menu e footer padronizados em todas as páginas.
- Busca de produtos com mensagem de "não encontrado".
- Mega menu em "TODOS OS PRODUTOS".
- Gaveta lateral do carrinho, com quantidade, remoção, cupom e frete.
- Frete regional por CEP (valores fictícios para demonstração).
- Checkout em página única com identificação, entrega, pagamento e resumo.
- Pix/boleto com 5% de desconto e cartão em até 6x.
- Cupons de demonstração: `GS10` (10%) e `BEMVINDO` (5%).
- Login e histórico de pedidos salvos no navegador.

## Estrutura

```text
.
├── *.html                 # Páginas do site
├── produtos.css           # Estilos das páginas novas (carrinho, checkout, conta...)
├── IMGS/
│   ├── style.css          # Estilos compartilhados (header, menu, footer, gaveta)
│   ├── dados-produtos.js  # Catálogo, sabores e tabela de frete
│   ├── carrinho.js        # Carrinho, gaveta e cálculo de totais
│   ├── conta.js           # Login, contas e pedidos
│   └── ...                # Logos, banners e imagens dos produtos
└── ...                    # Pastas de imagens por categoria
```

## Importante

- Este projeto é **somente front-end**. Não há backend, banco de dados ou pagamento real.
- Contas, carrinho, cupons e pedidos ficam no `localStorage` do navegador.
- O checkout é uma **simulação**: nenhum valor é cobrado.
- Os valores de frete são fictícios e servem apenas para demonstrar o fluxo.
- A ordem de carregamento dos scripts é: `dados-produtos.js` → `carrinho.js` → `conta.js`.

## Como contribuir

```bash
# 1. Clone o repositório
git clone https://github.com/Pedrovcas/Gaudereto-Suplementos.git
cd Gaudereto-Suplementos

# 2. Crie uma branch para sua alteração
git checkout -b minha-alteracao

# 3. Faça as mudanças e teste localmente
python3 -m http.server 8126

# 4. Salve e envie
git add .
git commit -m "Descreva sua alteração"
git push origin minha-alteracao
```

Depois é só abrir um Pull Request no GitHub.

## Contato

- Instagram: [@gaudereto_suplementos](https://www.instagram.com/gaudereto_suplementos)
- WhatsApp: [+55 61 98541-8346](https://wa.me/5561985418346)
