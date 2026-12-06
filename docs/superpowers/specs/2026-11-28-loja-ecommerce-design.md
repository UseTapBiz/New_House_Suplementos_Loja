# Design — Loja protótipo com cara de e-commerce

## Intenção
Transformar o protótipo atual (`New House Suplementos _ Loja (protótipo).html`) em uma experiência de loja virtual reconhecível: página de produto com produtos relacionados em destaque e um popup de cross-sell no momento da finalização do pedido, aumentando o ticket médio sem sair do formato de arquivo único.

## Objetivos
- Página de detalhe do produto com breadcrumb, imagem grande, preço, quantidade, frete, selos de confiança e uma seção ampla de "Quem comprou também levou".
- Popup no clique de "Finalizar pedido" sugerindo produtos complementares, respeitando estoque e itens já no carrinho, com ações claras de adicionar, pular e voltar.
- Ajustes de apresentação típicos de e-commerce: barra de frete grátis, navegação de categorias, badges e fechamento por teclado dos overlays.
- Corrigir os erros encontrados na auditoria antes de entregar.

## Não-objetivos
- Backend, Supabase real, pagamento online ou cadastro de cliente. O pedido continua indo pelo WhatsApp e o painel continua em `localStorage`.
- Separar o HTML em múltiplos arquivos ou introduzir frameworks/build.

## Anti-objetivos
- Popup que bloqueie a finalização ou que apareça sem saída visível.
- Sugestões de produtos esgotados, ocultos ou já presentes no carrinho.
- Perder o estado do carrinho ao interagir com os overlays.

## Restrições
- Arquivo único, HTML + CSS + JS puro, `lang="pt-BR"`, fonte e identidade visual atuais (tema escuro/neon) preservadas.
- Dados de exemplo e persistência em `localStorage` continuam funcionando, inclusive após "Restaurar dados".
- Testes automatizados em Node puro (`node --test`), sem dependências externas.

## Abordagens consideradas
1. **Manter modal, mas ampliar e estruturar como página de produto** (escolhida): reusa o overlay existente, evita router e mantém o arquivo único. A seção de relacionados ganha largura total e cards horizontais.
2. **Rota real `#produto/ID` com troca de seções**: mais parecido com e-commerce, porém exige router, histórico e mais estado — exagero para protótipo de arquivo único.
3. **Abrir página de produto em nova aba**: quebra a continuidade do carrinho e do WhatsApp.

## Decisões do builder
- `suggestRelated(p, limit)` e `suggestAddOns(cart, limit)` serão funções puras no mesmo `<script>`, testáveis via extração do script em VM.
- Related: mesma categoria primeiro, depois categorias complementares, priorizando disponíveis e proximidade de preço.
- Cross-sell: itens disponíveis, não ocultos, não presentes no carrinho, ordenados por complementaridade com as categorias do carrinho.
- Barra de frete grátis: limite de R$ 199, calculado sobre o subtotal com preço promocional.
- Overlays ganham `role="dialog"`, `aria-modal`, foco inicial e fechamento por `Escape`.

## O que fica para o implementador
- Escolher os textos finais de copy e o número exato de cards (3 relacionados, até 3 adicionais).
- Ajustar cores/respiro conforme a identidade já existente.
