import test from 'node:test';
import assert from 'node:assert/strict';
import { html, loadStore } from './helpers.mjs';

test('related products put the same category first', () => {
  const s = loadStore();
  assert.equal(s.run('suggestRelated(P(1),3).map(p=>p.id).join(",")'), '2,8,5');
});

test('related products never include the product itself', () => {
  const s = loadStore();
  assert.equal(s.run('suggestRelated(P(1),8).includes(P(1))'), false);
});

test('related products skip hidden products', () => {
  const s = loadStore();
  s.run("P(2).status='oculto'");
  assert.equal(s.run('suggestRelated(P(1),3).map(p=>p.id).includes(2)'), false);
});

test('add-on suggestions skip products already in the cart', () => {
  const s = loadStore();
  assert.equal(s.run('suggestAddOns({1:1,8:1},3).map(p=>p.id).includes(1)'), false);
  assert.equal(s.run('suggestAddOns({1:1,8:1},3).map(p=>p.id).includes(8)'), false);
});

test('add-on suggestions skip unavailable products', () => {
  const s = loadStore();
  assert.equal(s.run('suggestAddOns({},20).map(p=>p.id).includes(6)'), false);
});

test('add-on offers use category relevance, then price proximity for ties', () => {
  const s = loadStore();
  assert.equal(s.run('suggestAddOns({1:1},3).map(p=>p.id).join(",")'), '8,5,3');
  assert.equal(s.run('suggestAddOns({3:1,4:1},4).map(p=>p.id).join(",")'), '8,5,1,2');
});

test('add-on suggestions return empty when every eligible product is in the cart', () => {
  const s = loadStore();
  assert.equal(s.run('suggestAddOns({1:1,2:1,3:1,4:1,5:1,7:1,8:1},3).length'), 0);
});

test('cart subtotal uses the promotional price', () => {
  const s = loadStore();
  s.run('cart={1:2}');
  assert.ok(Math.abs(s.run('cartSubtotal()') - 339.8) < 0.001);
});

test('product page shows a related-products section with same-category items', () => {
  const s = loadStore();
  s.run('openP(1)');
  const h = s.el('#ov').innerHTML;
  assert.match(h, /Quem comprou este produto também levou/);
  assert.match(h, /Quem comprou este produto também levou[\s\S]*data-id="2"/);
});

test('product page quantity input is capped by stock', () => {
  const s = loadStore();
  s.run('openP(1)');
  assert.match(s.el('#ov').innerHTML, /id="pq"[^>]*max="12"/);
});

test('checkout popup offers a complementary product before the form', () => {
  const s = loadStore();
  s.run('cart={1:1};crossSell()');
  assert.equal(s.el('#ov').hidden, false);
  assert.match(s.el('#ov').innerHTML, /<h2>Aproveite e <span class="g">leve junto<\/span><\/h2>/);
  assert.match(s.el('#ov').innerHTML, /data-a="crossDone"/);
});

test('checkout skips the popup when no product can be suggested', () => {
  const s = loadStore();
  s.run('cart={1:1,2:1,3:1,4:1,5:1,7:1,8:1};A.form()');
  assert.equal(s.el('#ov').hidden, true);
  assert.equal(s.run('D.mode'), 'form');
});

test('adding a popup suggestion keeps the popup open and drops that suggestion', () => {
  const s = loadStore();
  s.run('cart={1:1};crossSell();A.cross(8)');
  assert.equal(s.el('#ov').hidden, false);
  assert.equal(s.run('cart[8]'), 1);
  assert.doesNotMatch(s.el('#ov').innerHTML, /data-a="cross" data-id="8"/);
});

test('continuing from the popup reveals the checkout form', () => {
  const s = loadStore();
  s.run('cart={1:1};crossSell();A.crossDone()');
  assert.equal(s.el('#ov').hidden, true);
  assert.equal(s.run('D.mode'), 'form');
  assert.match(s.el('#dr').innerHTML, /Enviar pedido pelo WhatsApp/);
});

test('free shipping message reports the missing amount', () => {
  const s = loadStore();
  assert.match(s.run('shippingText(100)'), /Faltam R\$\s?99,00 para frete grátis/);
});

test('free shipping progress never exceeds 100 percent', () => {
  const s = loadStore();
  assert.equal(s.run('shippingPct(250)'), 100);
  assert.equal(s.run('shippingPct(100)'), 50);
});

test('unsafe image values are not rendered as HTML attributes', () => {
  const s = loadStore();
  s.run(`P(1).img='x" onerror="window.__x=1'`);
  s.run('openP(1)');
  assert.doesNotMatch(s.el('#ov').innerHTML, /onerror/);
  assert.match(s.el('#ov').innerHTML, /aria-hidden="true"/);
});

test('cart cleanup drops invalid quantities and unknown products', () => {
  const s = loadStore();
  s.run('cart={1:-3,2:1.5,999:2};cleanCart()');
  assert.equal(s.run('JSON.stringify(cart)'), '{"2":1}');
});

test('cart display drops unavailable items so shipping and totals agree', () => {
  const s = loadStore();
  s.run(`P(6).stock=0;P(6).status='indisponivel';cart={1:1,6:1};cartUI()`);
  assert.equal(s.run('JSON.stringify(cart)'), '{"1":1}');
  assert.match(s.el('#sbt').textContent, /Faltam R\$\s?29,10/);
  assert.doesNotMatch(s.el('#dr').innerHTML, /Multivitamínico/);
});

test('order status stays unchanged when stock is insufficient', () => {
  const s = loadStore();
  s.run(`db.orders.unshift({n:9001,name:'Teste',phone:'5551999999999',items:[{pid:1,name:'Whey',qty:999,unit:169.9}],total:169.9,status:ST[0],applied:false});setSt(db.orders[0],'Confirmado')`);
  assert.equal(s.run('db.orders[0].status'), 'Aguardando confirmação');
  assert.match(s.el('#t').textContent, /Estoque insuficiente/);
});

test('checkout with an empty cart does not open the flow', () => {
  const s = loadStore();
  s.run('cart={};A.form()');
  assert.equal(s.run('D.mode'), 'cart');
  assert.match(s.el('#t').textContent, /carrinho está vazio/);
});

test('product modal keeps vertical scrolling so related products are reachable', () => {
  const base = html.match(/\.md\{([^}]*)\}/)[1];
  const wide = html.match(/\.md\.wide\{([^}]*)\}/)[1];
  assert.match(base, /overflow:\s*auto/);
  assert.doesNotMatch(wide, /overflow(-y)?:\s*hidden/);
});
