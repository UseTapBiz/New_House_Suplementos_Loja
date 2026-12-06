# Loja e-commerce protótipo — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Acrescentar página de produto com relacionados e popup de cross-sell no checkout, com acabamento de e-commerce e erros corrigidos.

**Architecture:** Arquivo HTML único mantido. Novas funções puras de sugestão vivem no mesmo `<script>` e são testadas por um harness Node que extrai o script e o executa em VM com stubs mínimos de DOM. A UI reutiliza o overlay `#ov` para produto e cross-sell, e o drawer `#dr` para carrinho.

**Tech Stack:** HTML5, CSS, JavaScript ES2020+, Node `node:test`, `node:vm`.

**Spec:** `docs/superpowers/specs/2026-11-28-loja-ecommerce-design.md`

## Global Constraints
- Arquivo: `New House Suplementos _ Loja (protótipo).html` na raiz da pasta.
- `lang="pt-BR"`, tema escuro/neon e fontes atuais preservados.
- Sem dependências externas em runtime; sem build.
- Pedido continua sendo enviado pelo WhatsApp; dados em `localStorage`.
- Todo texto vindo de produto passa por `esc()` antes de ir para HTML.

## Review Focus
- Carrinho vazio / item esgotado entre abrir popup e enviar pedido → popup não deve sugerir item esgotado e `send()` continua ajustando estoque.
- Produto oculto ou sem estoque sugerido → funções de sugestão devem filtrar `status !== 'oculto'` e `ok(p)`.
- Item já no carrinho sugerido novamente → `suggestAddOns` deve excluir.
- Overlay fechado por Escape/X durante o cross-sell → voltar ao carrinho, não para o formulário, e sem perder itens.
- Dados editados no painel com HTML/aspas → escaping e atributos de imagem precisam continuar seguros.

---

### Task 1: Harness de teste e funções de sugestão

**Files:**
- Create: `tests/logic.test.mjs`
- Modify: `New House Suplementos _ Loja (protótipo).html` (bloco `<script>`)

**Interfaces:**
- Produces: `suggestRelated(product, limit=3)`, `suggestAddOns(cart, limit=3)`, `cartSubtotal()` — funções globais no script da loja, acessíveis no VM de teste.

- [x] **Step 1: Escrever testes que falham** para: relacionados da mesma categoria primeiro; exclusão do próprio produto e de ocultos; add-ons que excluem itens do carrinho e esgotados; subtotal usando preço promocional.
- [x] **Step 2: Rodar `node --test tests` e confirmar falha** por funções ausentes.
- [x] **Step 3: Implementar as três funções** no script da loja, reaproveitando `P`, `pr`, `ok`, `cart`.
- [x] **Step 4: Rodar `node --test tests` e confirmar aprovação**.
- [x] **Step 5: Commit** (se houver git; caso contrário, registrar no relatório).

### Task 2: Página de produto com relacionados em destaque

**Files:**
- Modify: HTML (CSS: `.ov.page`, `.pd`, `.pdg`, `.rel`, `.ship`; JS: `openP`, `A`)

**Interfaces:**
- Consumes: `suggestRelated` (Task 1), `img`, `tile`, `money`, `off`, `ok`, `add`.
- Produces: `openP(id)` agora renderiza uma página larga com breadcrumb, galeria, painel de compra, abas e faixa de relacionados.

- [x] **Step 1: Teste de UI** no harness: `openP(1)` deve produzir HTML contendo "Relacionados", "Quem comprou este produto também levou" e pelo menos um card de produto da mesma categoria.
- [x] **Step 2: Rodar teste e ver falha**.
- [x] **Step 3: Implementar CSS e novo `openP`**, mantendo `data-a="addq"` e fechamento.
- [x] **Step 4: Rodar testes e ver passagem**.
- [x] **Step 5: Commit/registro**.

### Task 3: Popup de cross-sell na finalização

**Files:**
- Modify: HTML (CSS do popup compacto; JS: `crossSell`, `A.form`, `A.cross`, `A.crossDone`, `A.backCart`)

**Interfaces:**
- Consumes: `suggestAddOns` (Task 1), `add`, `cartUI`, `D.mode`.
- Produces: `crossSell()` abre overlay com até 3 sugestões; `A.crossDone` fecha e chama `A.form`; `A.cross` adiciona item e reabre o popup atualizado.

- [x] **Step 1: Testes que falham**: `suggestAddOns` com carrinho vazio retorna itens; com todos os elegíveis no carrinho retorna `[]`; `crossSell()` com `[]` não abre overlay e chama o modo formulário.
- [x] **Step 2: Rodar e ver falha**.
- [x] **Step 3: Implementar fluxo** `A.form` → `crossSell()`, opp com "Adicionar", "Continuar para finalizar", "Voltar ao carrinho", e pular quando não houver sugestões.
- [x] **Step 4: Rodar testes e ver passagem**.
- [x] **Step 5: Commit/registro**.

### Task 4: Acabamento de e-commerce e acessibilidade

**Files:**
- Modify: HTML (header, CSS, `cartUI`, listeners globais)

- [x] **Step 1: Testes** para `cartSubtotal()` e `shippingText()` com valores abaixo/acima de R$ 199.
- [x] **Step 2: Ver falha**.
- [x] **Step 3: Implementar** barra de frete grátis, nav de categorias no desktop, selos no painel de compra, `role="dialog"`/`aria-modal`, foco inicial e `Escape`.
- [x] **Step 4: Ver passagem** de todos os testes.
- [x] **Step 5: Commit/registro**.

### Task 5: Verificação completa

- [x] Rodar `node --check` no script extraído.
- [x] Rodar `node --test tests` — suíte inteira verde.
- [x] Abrir o HTML em navegador real com Playwright, exercitar: busca, filtro, abrir produto, adicionar, abrir carrinho, finalizar → popup → adicionar → formulário, WhatsApp gerado, painel admin.
- [x] Verificar console sem erros e sem avisos de acessibilidade críticos.
- [x] Corrigir qualquer falha e repetir até limpo.
