# New House Suplementos — Loja (vitrine)

Site da New House Suplementos em arquivos separados, pronto para abrir no computador ou publicar em uma hospedagem.

## Estrutura

```
new-house-suplementos/
├── index.html              # Página da loja
├── css/
│   └── style.css           # Todo o visual do site
├── js/
│   └── script.js           # Catálogo, carrinho, filtros e painel admin
├── assets/
│   └── images/
│       ├── logo.webp       # Logotipo (também usado como ícone da aba)
│       ├── loja.webp       # Foto da loja, usada no banner
│       └── equipe.webp     # Foto da equipe, na seção Sobre
└── README.md               # Este arquivo
```

## Como abrir

1. Extraia o ZIP em uma pasta.
2. Abra o arquivo `index.html` com dois cliques, ou arraste-o para o navegador.
3. Para publicar, envie toda a pasta (mantendo as pastas `css`, `js` e `assets`) para a hospedagem.

> As fontes Archivo e Hanken Grotesk são carregadas do Google Fonts, então o site precisa de internet para mostrar as fontes exatas. Sem internet, ele usa as fontes do sistema.

## O que o site tem

- Catálogo com busca, filtros por marca, preço e disponibilidade, e ordenação.
- Página de cada produto, com especificações, sabores/tamanhos e produtos relacionados.
- Carrinho com frete grátis acima de R$ 199 e sugestão de produto complementar ao finalizar.
- Pedido finalizado pelo WhatsApp da loja: (51) 99013-3245.
- Painel administrativo em `#admin` (senha de demonstração: `admin123`) para editar produtos, preços, estoque, pedidos e movimentos.

## Importante

- **Produtos, preços e estoque são exemplos** — troque-os no painel admin ou direto no arquivo `js/script.js`.
- Os dados (produtos, pedidos e estoque) ficam salvos apenas no navegador de quem abre o site (localStorage), não em um servidor.
- Endereço da loja: Av. Alcides Maia, 109, Loja 1 — Porto Alegre/RS.
