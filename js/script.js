const K='nh_proto_v1';
const IC={
'Whey Protein':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 3h9v3h-9z"/><path d="M8.7 6h6.6l.9 3.2V19a2 2 0 0 1-2 2H9.8a2 2 0 0 1-2-2V9.2L8.7 6z"/><path d="M7.8 13h8.4"/></svg>',
'Creatina':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6.8 6.8v10.4M17.2 6.8v10.4M3.6 9.2v5.6M20.4 9.2v5.6M6.8 12h10.4"/></svg>',
'Pré-treino':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.5 4.8 13.5h6L9.6 21.5l8.4-11h-6.1L13 2.5z"/></svg>',
'Aminoácidos':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.6 20.4a5.2 5.2 0 0 1-7.2-7.2l7.2-7.2a5.2 5.2 0 1 1 7.2 7.2l-7.2 7.2z"/><path d="m6.8 10.4 6.8 6.8"/></svg>',
'Vitaminas':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12.5" r="8.5"/><path d="M12 12.5V4M12 12.5l7.4 4.3M12 12.5l-7.4 4.3"/><path d="M12 4c.6-1.4 1.9-2 3.5-2"/></svg>',
'Hipercalóricos':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 13h17a8.5 8.5 0 0 1-17 0z"/><path d="M7.5 9.8C9 8.4 15 8.4 16.5 9.8"/><path d="M9 5.6c0-1.1 1-1.3 1-2.6M14 5.6c0-1.1 1-1.3 1-2.6"/></svg>',
'Acessórios':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 2.8h5.6V5H9.2z"/><path d="M10 5h4l.8 3.2V19a2 2 0 0 1-2 2h-1.6a2 2 0 0 1-2-2V8.2L10 5z"/><path d="M9.2 13.5h5.6"/></svg>'};
const ICDEF=IC['Creatina'];
const TRUST={
check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.4 12.3 2.5 2.5 4.8-5.3"/></svg>',
truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5.5H14V15H2.5z"/><path d="M14 9.5h3.8l3.2 3.2V15H14"/><circle cx="6.8" cy="17.3" r="1.9"/><circle cx="17" cy="17.3" r="1.9"/></svg>',
chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z"/></svg>',
shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 2.8v5.4c0 4.8-3.4 7.7-7 9.8-3.6-2.1-7-5-7-9.8V5.8L12 3z"/><path d="m9 11.6 2.2 2.2 4.3-4.4"/></svg>'};
const ST=['Aguardando confirmação','Confirmado','Em separação','Pronto para retirada','Saiu para entrega','Concluído','Cancelado'];
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const seed=()=>({wa:'5551990133245',cats:Object.keys(IC),seq:1000,orders:[],moves:[],products:[
['Whey Protein 900g','Marca A','Whey Protein',199.9,169.9,12,3],['Whey Protein Isolado 900g','Marca B','Whey Protein',259.9,0,5,2],
['Creatina 300g','Marca A','Creatina',89.9,0,20,5],['Pré-treino 300g','Marca C','Pré-treino',119.9,99.9,8,3],
['BCAA 120 cápsulas','Marca B','Aminoácidos',74.9,0,2,3],['Multivitamínico 60 cápsulas','Marca C','Vitaminas',49.9,0,0,3],
['Hipercalórico 3kg','Marca A','Hipercalóricos',149.9,0,6,2],['Coqueteleira 600ml','Marca C','Acessórios',29.9,24.9,15,4]
].map((a,i)=>({id:i+1,name:a[0],brand:a[1],cat:a[2],price:a[3],promo:a[4]||null,stock:a[5],min:a[6],sku:'EX-'+(100+i),status:a[5]?'disponivel':'indisponivel',desc:'Descrição de exemplo. Edite no painel administrativo.'}))});
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
let db=ld(K,null)||seed(),cart=ld(K+'c',{}),F={q:'',cat:'',brand:'',price:'',av:'',sort:'new'},D={mode:'cart',last:0},busy=false,authed=false,T='dash',lastFocus=null,xopen=false;
const sv=()=>{const bd=JSON.stringify(db),bc=JSON.stringify(cart);try{localStorage.setItem(K,bd);localStorage.setItem(K+'c',bc)}catch(e){try{db=JSON.parse(bd);cart=JSON.parse(bc)}catch(e2){}toast('Não foi possível salvar neste navegador')}};
const P=id=>db.products.find(p=>p.id==id),pr=p=>p.promo&&p.promo<p.price?p.promo:p.price,ok=p=>p.status==='disponivel'&&p.stock>0;
let tm;function toast(m){const t=$('#t');t.textContent=m;t.hidden=false;clearTimeout(tm);tm=setTimeout(()=>t.hidden=true,2600)}
const off=p=>p.promo&&p.promo<p.price;
const COMP={'Whey Protein':['Acessórios','Aminoácidos','Creatina'],'Creatina':['Acessórios','Whey Protein','Pré-treino'],'Pré-treino':['Acessórios','Aminoácidos'],'Aminoácidos':['Acessórios','Whey Protein'],'Hipercalóricos':['Acessórios','Whey Protein'],'Vitaminas':['Whey Protein','Acessórios'],'Acessórios':['Whey Protein','Creatina']};
const rank=(cat,p)=>{if(p.cat===cat)return 0;const i=(COMP[cat]||[]).indexOf(p.cat);return i<0?4:i+1};
const score=(a,b)=>Math.abs(pr(a)-pr(b));
const refPrice=c=>{const e=Object.entries(c).map(([id,q])=>[P(id),Math.max(1,Number(q)||1)]).filter(([p])=>p),n=e.reduce((s,[,q])=>s+q,0);return n?e.reduce((s,[p,q])=>s+pr(p)*q,0)/n:0};
function suggestRelated(p,limit=3){if(!p)return[];return db.products.filter(x=>x.id!==p.id&&x.status!=='oculto'&&ok(x)).sort((a,b)=>rank(p.cat,a)-rank(p.cat,b)||score(p,a)-score(p,b)||a.id-b.id).slice(0,limit)}
function suggestAddOns(c,limit=3){const ids=new Set(Object.keys(c).map(Number)),cs=[...new Set([...ids].map(i=>P(i)).filter(Boolean).map(p=>p.cat))];
  const l=db.products.filter(p=>!ids.has(Number(p.id))&&p.status!=='oculto'&&ok(p));
  const sc=p=>cs.length?Math.min(...cs.map(cat=>rank(cat,p))):(off(p)?1:2),ref=refPrice(c),near=p=>Math.abs(pr(p)-ref);
  return l.sort((a,b)=>sc(a)-sc(b)||near(a)-near(b)||a.id-b.id).slice(0,limit)}
const cartSubtotal=()=>Object.entries(cart).reduce((s,[id,q])=>{const p=P(id);return s+(p&&ok(p)?pr(p)*q:0)},0);
const FREE=199,shippingPct=s=>Math.min(100,Math.round(s/FREE*100));
const shippingText=s=>s>=FREE?'Você ganhou frete grátis neste pedido!':`Faltam ${money(FREE-s)} para frete grátis`;
const IMG_OK=/^data:image\/(?:png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/;
const safeImg=p=>IMG_OK.test(p.img||'')?`<img src="${p.img}" alt="">`:`<span class="ci" aria-hidden="true">${IC[p.cat]||ICDEF}</span>`;
const img=p=>safeImg(p);
function cleanCart(){for(const[k,v]of Object.entries(cart)){const p=P(k),n=Math.floor(Number(v));if(!p||!ok(p)||!Number.isFinite(n)||n<=0){delete cart[k];continue}const q=Math.min(n,p.stock);if(q<=0)delete cart[k];else if(q!==v)cart[k]=q}}
cleanCart();
const tile=p=>`<article class="pc"><button class="ph" data-a="open" data-id="${p.id}" aria-label="Ver ${esc(p.name)}">${img(p)}${off(p)?`<em>-${Math.round((1-p.promo/p.price)*100)}%</em>`:''}${ok(p)?'':'<u>Indisponível</u>'}</button><small>${esc(p.brand)} · ${esc(p.cat)}</small><h3>${esc(p.name)}</h3><div class="pp">${off(p)?`<s>${money(p.price)}</s>`:''}<b>${money(pr(p))}</b></div><button class="btn" data-a="add" data-id="${p.id}" ${ok(p)?'':'disabled'}>${ok(p)?'Adicionar':'Indisponível'}</button></article>`;
function grid(){let l=db.products.filter(p=>p.status!=='oculto');const q=F.q.toLowerCase();
if(q)l=l.filter(p=>(p.name+' '+p.brand+' '+(p.desc||'')).toLowerCase().includes(q));
if(F.cat==='promo')l=l.filter(off);else if(F.cat)l=l.filter(p=>p.cat===F.cat);
if(F.brand)l=l.filter(p=>p.brand===F.brand);
if(F.price){const[a,b]=F.price.split('-').map(Number);l=l.filter(p=>pr(p)>=a&&pr(p)<b)}
if(F.av)l=l.filter(ok);
l.sort({new:(a,b)=>b.id-a.id,asc:(a,b)=>pr(a)-pr(b),desc:(a,b)=>pr(b)-pr(a),name:(a,b)=>a.name.localeCompare(b.name,'pt')}[F.sort]);
$('#grid').innerHTML=l.length?l.map(tile).join(''):'<p class="empty">Nenhum produto encontrado.</p>'}
function shell(){const cs=[['','Todos'],['promo','Ofertas'],...db.cats.map(c=>[c,c])];
$('#chips').innerHTML=cs.map(([v,n])=>`<button class="chip${F.cat===v?' on':''}" data-a="cat" data-id="${esc(v)}">${esc(n)}</button>`).join('');
const bs=[...new Set(db.products.map(p=>p.brand).filter(Boolean))].sort();
$('#fb').innerHTML='<option value="">Todas as marcas</option>'+bs.map(b=>`<option${F.brand===b?' selected':''}>${esc(b)}</option>`).join('');
$('#ft').innerHTML='<div><b>Endereço</b>Av. Alcides Maia, 109, Loja 1<br><a href="https://www.google.com/maps/place/New+House+Suplementos/@-29.9897639,-51.1284693,17z/data=!3m1!4b1!4m6!3m5!1s0x9519777fc6f19e21:0x70b2e4bfc2658bef!8m2!3d-29.9897686!4d-51.1258944!16s%2Fg%2F11z_8dyvnm" target="_blank" rel="noopener">Como chegar</a></div><div><b>Horário</b>Seg a sex 07h30 às 19h00<br>Sábado 08h00 às 17h00</div><div><b>Contato</b><a href="https://wa.me/'+esc(db.wa)+'" target="_blank" rel="noopener">WhatsApp</a> · <a href="https://www.instagram.com/newhouse_suplementos/" target="_blank" rel="noopener">Instagram</a><br><a href="#admin">Área da equipe</a></div>';extra();grid();cartUI()}
const RV=[["Teles Casanova","Ótima. Lá você encontra tudo que precisa para se manter bem com seus exercícios. Loja bonita e aconchegante"],["Juliano Inacio","Nota mil recomendo muito, muita variedade e muitas ofertas, produtos de muita qualidade"],["Jaqueline Heiderich","Excelente atendimento, produtos de qualidade e preço acessível. Super indico! Não troco por nenhuma outra loja."],["Douglas Correa Rodrigues","Loja de suplementos muito completa. Ótimo atendimento e produtos de qualidade!"],["Luana Carminatti","Excelente atendimento!! A loja conta com várias opções saudáveis pra facilitar a rotina."],["Rosane Casanova","Maravilhosa. Ótimo atendimento e acolhimento."]];
function extra(){const vis=db.products.filter(p=>p.status!=='oculto');
$('#cg').innerHTML=db.cats.map(c=>{const n=vis.filter(p=>p.cat===c).length;return`<button class="cc" data-a="cat2" data-id="${esc(c)}"><span class="ci">${IC[c]||ICDEF}</span><b>${esc(c)}</b><small>${n} ${n==1?'produto':'produtos'}</small></button>`}).join('');
const of=vis.filter(off);$('#ofertas').hidden=!of.length;$('#og').innerHTML=of.slice(0,4).map(tile).join('');
$('#rv').innerHTML=RV.map(([n,x])=>`<article><div class="st" role="img" aria-label="5 estrelas">★★★★★</div><p>${esc(x)}</p><small>${esc(n)} · avaliação no Google</small></article>`).join('');
$('#wf').href='https://wa.me/'+db.wa}
const wa=o=>`https://wa.me/${db.wa}?text=`+encodeURIComponent(`Olá! Gostaria de realizar um pedido.\n\nPedido nº: #${o.n}\n\nCliente: ${o.name}\n\nEndereço de entrega: ${o.address||'Não informado'}\n\nPRODUTOS:\n\n`+o.items.map(i=>`${i.qty}x ${i.name}\nValor unitário: ${money(i.unit)}\nSubtotal: ${money(i.qty*i.unit)}`).join('\n\n')+`\n\nTOTAL: ${money(o.total)}`+(o.notes?`\n\nObservações: ${o.notes}`:'')+'\n\nAguardo confirmação. Obrigado!');
function add(id,n=1){const p=P(id);if(!p||!ok(p))return toast('Produto indisponível');const q=(cart[id]||0)+n;if(q>p.stock){cart[id]=p.stock;toast('Máximo em estoque: '+p.stock)}else{cart[id]=q;toast('Adicionado ao carrinho')}sv();cartUI()}
function cartUI(){cleanCart();const ids=Object.keys(cart).filter(i=>P(i));$('#cc').textContent=ids.reduce((s,i)=>s+cart[i],0);const sub=cartSubtotal();$('#sbt').textContent=shippingText(sub);$('#sbf').style.width=shippingPct(sub)+'%';const d=$('#dr');let h='<div class="tot"><span>Carrinho</span><button class="btn s" data-a="close">Fechar</button></div>';
if(D.mode==='done'){const o=db.orders.find(o=>o.n===D.last);h+=`<h3 style="font-size:1.25rem">Pedido #${D.last} registrado</h3><p>Status: aguardando confirmação. Se o WhatsApp não abriu, toque abaixo para enviar a mensagem.</p>${o?`<a class="btn w" href="${wa(o)}" target="_blank" rel="noopener">Abrir WhatsApp novamente</a>`:''}<button class="btn s w" data-a="close">Continuar comprando</button>`}
else if(!ids.length)h+='<p class="empty">Seu carrinho está vazio.</p>';
else{let tot=0;h+=ids.map(i=>{const p=P(i),q=cart[i];tot+=q*pr(p);return`<div class="it"><div class="ph">${img(p)}</div><div><b>${esc(p.name)}</b><div class="qt"><button data-a="dec" data-id="${i}" aria-label="Diminuir ${esc(p.name)}">-</button>${q}<button data-a="inc" data-id="${i}" aria-label="Aumentar ${esc(p.name)}">+</button><button class="rm" data-a="rm" data-id="${i}" aria-label="Remover ${esc(p.name)}">Remover</button></div></div><b>${money(q*pr(p))}</b></div>`}).join('');
h+=`<div class="tot"><span>Total</span><span>${money(tot)}</span></div>`;
h+=D.mode==='form'?`<label for="cn">Seu nome</label><input id="cn" autocomplete="name"><label for="cp">Telefone com DDD</label><input id="cp" type="tel" autocomplete="tel"><label for="ce">Endereço de entrega</label><input id="ce" autocomplete="street-address" placeholder="Rua, número, bairro, cidade - UF"><label for="cx">Observações (opcional)</label><textarea id="cx" rows="2"></textarea><button class="btn w" data-a="send" ${busy?'disabled':''}>Enviar pedido pelo WhatsApp</button>`:'<button class="btn w" data-a="form">FINALIZAR PEDIDO PELO WHATSAPP</button>'}
d.innerHTML=h}
function send(){if(busy)return;const name=$('#cn').value.trim(),ph=$('#cp').value.replace(/\D/g,''),addr=$('#ce').value.trim();if(name.length<2||ph.length<10||addr.length<5)return toast('Informe nome, telefone e endereço válidos');
busy=true;const items=[];let ch=false;
for(const[id,q]of Object.entries(cart)){const p=P(id);if(!p||!ok(p)){ch=true;delete cart[id];continue}const n=Math.min(q,p.stock);if(n!==q)ch=true;cart[id]=n;items.push({pid:p.id,name:p.name,qty:n,unit:pr(p)})}
if(ch||!items.length){busy=false;sv();D.mode='cart';cartUI();return toast('Itens ajustados conforme estoque. Revise o carrinho.')}
const o={n:++db.seq,name,phone:ph,address:addr,notes:$('#cx').value.trim(),items,total:items.reduce((s,i)=>s+i.qty*i.unit,0),status:ST[0],date:new Date().toISOString(),applied:false};
db.orders.unshift(o);cart={};sv();D.mode='done';D.last=o.n;cartUI();window.open(wa(o),'_blank','noopener');busy=false}
function syncLock(){const ov=!$('#ov').hidden,open=$('#dr').classList.contains('on'),on=ov||open;document.body.style.overflow=on?'hidden':'';$('#store').inert=on;$('#dr').inert=ov||!open;$('#adm').inert=ov}
function closeOv(restore=true){const o=$('#ov');o.hidden=true;o.className='ov';syncLock();if(restore)lastFocus?.focus?.()}
function showOv(cls,keepFocus=false){if(!keepFocus)lastFocus=document.activeElement;$('#ov').className='ov '+cls;$('#ov').hidden=false;syncLock();($('#ov').querySelector?.('[data-autofocus]')||$('#ov').querySelector?.('button'))?.focus?.()}
function xcard(p,main=false){return`<div class="xcard"><div class="ph">${img(p)}</div><div><small>${esc(p.brand)} · ${esc(p.cat)}</small><b>${esc(p.name)}</b><div class="pp">${off(p)?`<s>${money(p.price)}</s>`:''}<b>${money(pr(p))}</b></div><button class="btn" data-a="cross" data-id="${p.id}"${main?' data-autofocus':''}>Adicionar ao pedido +</button></div></div>`}
function crossSell(keepFocus=false){
  if(!keepFocus)xopen=false;
  if(!Object.keys(cart).filter(i=>P(i)&&cart[i]>0).length){D.mode='cart';cartUI();return toast('Seu carrinho está vazio')}
  const inCart=new Set(Object.keys(cart).map(Number));
  const all=suggestAddOns(cart,3).filter(p=>!inCart.has(Number(p.id)));
  if(!all.length){if(keepFocus||!$('#ov').hidden)closeOv(false);toForm();return}
  const [main,...alts]=all;
  $('#ov').innerHTML=`<div class="md cross" role="dialog" aria-modal="true" aria-label="Finalizar pedido">
   <button class="btn s" data-a="crossBack" style="float:right">Voltar</button>
   <div class="tag">Seu pedido está quase pronto</div>
   <h2>Aproveite e <span class="g">leve junto</span></h2>
   <p style="color:var(--mu);margin:.2rem 0 1rem">Um produto que combina com seu carrinho, na mesma entrega.</p>
   ${xcard(main,true)}
   ${alts.length?`<button class="btn s" data-a="crossMore">Ver outras sugestões</button><div id="xalts"${xopen?'':' hidden'}>${alts.map(xcard).join('')}</div>`:''}
   <div class="xactions"><button class="btn" data-a="crossDone">Continuar para finalizar</button><button class="btn s" data-a="crossBack">Voltar ao carrinho</button></div>
   <small style="color:var(--mu);display:block;margin-top:.8rem">Sem obrigação: finalize sem adicionar nada.</small>
  </div>`;showOv('cross',keepFocus)}
function toForm(){D.mode='form';cartUI();$('#cn')?.focus?.()}
function openP(id){const p=P(id);if(!p)return;const rel=suggestRelated(p,3),can=ok(p),price=pr(p);
$('#ov').innerHTML=`<div class="md wide" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
  <div class="pdh"><div class="crumb">Início / ${esc(p.cat)} / <b>${esc(p.name)}</b></div><button class="btn s" data-a="x">Fechar ✕</button></div>
  <div class="pd">
   <div><div class="pdg">${img(p)}${off(p)?`<em>-${Math.round((1-p.promo/p.price)*100)}%</em>`:''}${can?'':'<u>Indisponível</u>'}</div>
   <div class="trust"><div>${TRUST.check} Produto original com nota fiscal</div><div>${TRUST.truck} Enviamos em até 24h</div><div>${TRUST.chat} Atendimento pelo WhatsApp</div><div>${TRUST.shield} Compra segura na loja</div></div></div>
   <div class="pinfo"><span class="tag">${esc(p.brand)} · ${esc(p.cat)}</span><h2>${esc(p.name)}</h2>
    <div class="st" role="img" aria-label="5 estrelas">★★★★★</div> <small>4,9 · avaliações no Google</small>
    <div class="pp" style="margin-top:.8rem">${off(p)?`<s>${money(p.price)}</s>`:''}<b>${money(price)}</b>${off(p)?`<span class="save">Economize ${money(p.price-price)}</span>`:''}</div>
    <p class="inst"> valor à vista · combine o pagamento pelo WhatsApp</p>
    <p class="av${can?'':' no'}">${can?`● Em estoque (${p.stock} un.) · envio imediato`:'● Indisponível no momento'}</p>
    <div class="shipbox"><label for="cep">Calcular frete e prazo</label><div class="lin"><input id="cep" inputmode="numeric" placeholder="00000-000" maxlength="9"><button class="btn s" data-a="ship">Calcular</button></div><small id="shipres">Retirada grátis na loja · Av. Alcides Maia, 109</small></div>
    <label for="pq">Quantidade</label><div class="qbig"><button data-a="pqdec" aria-label="Diminuir quantidade">−</button><input id="pq" type="number" min="1" max="${p.stock}" value="1" ${can?'':'disabled'}><button data-a="pqinc" aria-label="Aumentar quantidade">+</button></div>
    <div class="cta">${can?`<button class="btn" data-a="addq" data-id="${p.id}" data-autofocus>Adicionar ao carrinho</button><button class="btn p" data-a="buynow" data-id="${p.id}">Comprar agora no WhatsApp</button>`:'<button class="btn" disabled>Indisponível</button>'}</div>
    <div class="ptabs"><button class="chip on" data-a="ptab" data-id="desc">Descrição</button><button class="chip" data-a="ptab" data-id="info">Informações</button></div>
    <div class="pbody" id="pdesc"><p>${esc(p.desc||'Sem descrição cadastrada.')}</p></div>
    <div class="pbody" id="pinfo" hidden><p><b>Marca:</b> ${esc(p.brand)}<br><b>Categoria:</b> ${esc(p.cat)}<br><b>SKU:</b> ${esc(p.sku)}<br><b>Disponibilidade:</b> ${can?'Em estoque':'Indisponível'}</p></div>
   </div></div>
  ${rel.length?`<section class="rel"><h3>Quem comprou este produto também levou</h3><div class="pg">${rel.map(tile).join('')}</div></section>`:''}
  <div class="mobbar"><b>${money(price)}</b>${can?`<button class="btn" data-a="addq" data-id="${p.id}">Adicionar</button>`:'<button class="btn" disabled>Indisponível</button>'}</div>
 </div>`;showOv('page')}
/* estoque */
function adj(p,n,type,why){n=Math.max(0,Math.floor(n));db.moves.unshift({d:new Date().toISOString(),pid:p.id,name:p.name,type,prev:p.stock,now:n,why});const was=p.stock;p.stock=n;if(n===0)p.status='indisponivel';else if(was===0&&p.status==='indisponivel')p.status='disponivel'}
function setSt(o,s){if(s==='Cancelado'||s===ST[0]){if(o.applied){o.items.forEach(i=>{const p=P(i.pid);if(p)adj(p,p.stock+i.qty,'Devolução','Pedido #'+o.n+' '+s.toLowerCase())});o.applied=false}}
else if(!o.applied){for(const i of o.items){const p=P(i.pid);if(!p||p.stock<i.qty){toast('Estoque insuficiente para '+i.name);admin();return o}}o.items.forEach(i=>{const p=P(i.pid);adj(p,p.stock-i.qty,'Baixa','Pedido #'+o.n+' confirmado')});o.applied=true}
o.status=s;sv();admin()}
/* admin */
const sb=p=>p.stock===0?'<span class="bd ex">Esgotado</span>':p.stock<=p.min?'<span class="bd lo">Estoque baixo</span>':'<span class="bd ok">Normal</span>';
function admin(){const a=$('#adm');
if(!authed){a.innerHTML='<div class="wrap ad"><a href="#">← Voltar à loja</a><h2 style="margin-top:1rem">Área da equipe</h2><div class="card" style="max-width:380px"><p class="empty">Protótipo: acesso de demonstração, senha <b>admin123</b>. Na versão final o login será feito pelo Supabase Auth.</p><label for="pw">Senha</label><input id="pw" type="password"><br><br><button class="btn w" data-a="login">Entrar</button></div></div>';return}
const pd=db.products,mv=pd.filter(p=>p.status!=='oculto');let b='';
if(T==='dash'){const c=s=>db.orders.filter(o=>o.status===s).length,mx=Math.max(1,...ST.map(c));
b=`<div class="kp"><div><b>${pd.length}</b>Produtos</div><div><b>${pd.filter(ok).length}</b>Disponíveis</div><div><b>${mv.filter(p=>!ok(p)).length}</b>Indisponíveis</div><div><b>${pd.filter(p=>p.stock>0&&p.stock<=p.min).length}</b>Estoque baixo</div><div><b>${db.orders.length}</b>Pedidos recebidos</div><div><b>${c(ST[0])}</b>Aguardando</div><div><b>${c(ST[2])}</b>Em separação</div><div><b>${c(ST[5])}</b>Concluídos</div></div><div class="card" style="margin-top:1rem"><h3 style="margin-bottom:.8rem">Pedidos por status</h3>${ST.map(s=>`<div style="display:grid;grid-template-columns:150px 1fr 24px;gap:.5rem;align-items:center;font-size:.85rem;margin-bottom:.4rem"><span>${s}</span><div class="bar2" style="width:${c(s)/mx*100}%;min-width:4px"></div><b>${c(s)}</b></div>`).join('')}</div>`}
if(T==='prod')b='<button class="btn" data-a="new">+ Novo produto</button><br><br>'+pd.map(p=>`<div class="row"><div class="ph">${img(p)}</div><div><b>${esc(p.name)}</b><br><small class="empty">${esc(p.brand)} · ${esc(p.cat)} · ${money(pr(p))} · SKU ${esc(p.sku)}</small><br>${sb(p)} <span class="bd">${p.stock} un.</span></div><div class="act"><input type="number" min="0" value="${p.stock}" id="s${p.id}" aria-label="Estoque"><button class="btn s" data-a="stk" data-id="${p.id}">Salvar estoque</button><select data-c="pst" data-id="${p.id}" aria-label="Situação"><option value="disponivel"${p.status==='disponivel'?' selected':''}>Disponível</option><option value="indisponivel"${p.status==='indisponivel'?' selected':''}>Indisponível</option><option value="oculto"${p.status==='oculto'?' selected':''}>Oculto</option></select><button class="btn s" data-a="edit" data-id="${p.id}">Editar</button><button class="btn p" data-a="del" data-id="${p.id}">Excluir</button></div></div>`).join('');
if(T==='ped')b=db.orders.length?db.orders.map(o=>`<div class="card" style="margin-bottom:.8rem"><b>Pedido #${o.n}</b> · ${new Date(o.date).toLocaleString('pt-BR')}<br>${esc(o.name)} · ${esc(o.phone)}${o.address?'<br>Endereço: '+esc(o.address):''}<ul>${o.items.map(i=>`<li>${i.qty}x ${esc(i.name)} (${money(i.unit)})</li>`).join('')}</ul>${o.notes?'<p>Obs.: '+esc(o.notes)+'</p>':''}<b>${money(o.total)}</b><div class="act" style="margin-top:.6rem"><select data-c="ost" data-id="${o.n}" aria-label="Status">${ST.map(s=>`<option${s===o.status?' selected':''}>${s}</option>`).join('')}</select><a class="btn s" target="_blank" rel="noopener" href="https://wa.me/${o.phone.length<=11?'55':''}${o.phone}">WhatsApp do cliente</a></div></div>`).join(''):'<p class="empty">Nenhum pedido ainda. Faça um pedido na loja para testar.</p>';
if(T==='est')b=db.moves.length?`<div class="card" style="overflow-x:auto"><table><tr><th>Data</th><th>Produto</th><th>Tipo</th><th>Antes → Depois</th><th>Motivo</th></tr>${db.moves.map(m=>`<tr><td>${new Date(m.d).toLocaleString('pt-BR')}</td><td>${esc(m.name)}</td><td>${esc(m.type)}</td><td>${m.prev} → ${m.now}</td><td>${esc(m.why)}</td></tr>`).join('')}</table></div>`:'<p class="empty">Nenhuma movimentação registrada.</p>';
if(T==='cfg')b=`<div class="card" style="max-width:420px"><label for="wn">Número do WhatsApp (com 55 e DDD)</label><input id="wn" value="${esc(db.wa)}"><br><br><button class="btn" data-a="cfg">Salvar</button> <button class="btn s" data-a="rst">Restaurar dados de exemplo</button></div><div class="card" style="max-width:420px;margin-top:1rem"><h3 style="margin-bottom:.6rem">Categorias</h3>${db.cats.map(c=>`<div class="act" style="justify-content:space-between;margin-bottom:.4rem"><span>${esc(c)}</span><button class="btn s" data-a="dc" data-id="${esc(c)}">Remover</button></div>`).join('')}<label for="nc">Nova categoria</label><input id="nc"><br><br><button class="btn" data-a="ac">Adicionar</button></div>`;
const tb=[['dash','Painel'],['prod','Produtos'],['ped','Pedidos'],['est','Estoque'],['cfg','Configurações']];
a.innerHTML=`<div class="wrap ad"><div class="bar" style="justify-content:space-between"><h2 style="margin:0">Painel <span class="g">administrativo</span></h2><span><a href="#">Ver loja</a> · <button class="chip" data-a="out">Sair</button></span></div><div class="tabs">${tb.map(([k,n])=>`<button class="chip${T===k?' on':''}" data-a="tab" data-id="${k}">${n}</button>`).join('')}</div>${b}</div>`}
function form(id){const p=id?P(id):{name:'',brand:'',cat:db.cats[0],price:'',promo:'',stock:0,min:3,sku:'',status:'disponivel',desc:''};
$('#ov').innerHTML=`<div class="md"><h2>${id?'Editar':'Novo'} produto</h2><div class="fg"><div class="f"><label for="fn">Nome</label><input id="fn" value="${esc(p.name)}"></div><div><label for="fm">Marca</label><input id="fm" value="${esc(p.brand)}"></div><div><label for="fc">Categoria</label><select id="fc">${db.cats.map(c=>`<option${c===p.cat?' selected':''}>${esc(c)}</option>`).join('')}</select></div><div><label for="fpr">Preço (R$)</label><input id="fpr" type="number" step="0.01" value="${p.price}"></div><div><label for="fpo">Promocional (R$)</label><input id="fpo" type="number" step="0.01" value="${p.promo||''}"></div><div><label for="fe">Estoque</label><input id="fe" type="number" min="0" value="${p.stock}"></div><div><label for="fmn">Estoque mínimo</label><input id="fmn" type="number" min="0" value="${p.min}"></div><div><label for="fk">SKU</label><input id="fk" value="${esc(p.sku)}"></div><div><label for="fst">Situação</label><select id="fst"><option value="disponivel"${p.status==='disponivel'?' selected':''}>Disponível</option><option value="indisponivel"${p.status==='indisponivel'?' selected':''}>Indisponível</option><option value="oculto"${p.status==='oculto'?' selected':''}>Oculto</option></select></div><div class="f"><label for="fd">Descrição</label><textarea id="fd" rows="3">${esc(p.desc)}</textarea></div><div class="f"><label for="fi">Imagem (opcional)</label><input id="fi" type="file" accept="image/*"></div></div><br><button class="btn" data-a="save" data-id="${id||''}">Salvar</button> <button class="btn s" data-a="x">Cancelar</button></div>`;showOv('form')}
async function save(id){const n=$('#fn').value.trim(),pc=parseFloat($('#fpr').value);if(!n||!(pc>0))return toast('Informe nome e preço válidos');
let p=id?P(id):null,im=p?.img;const f=$('#fi').files[0];if(f)im=await new Promise(r=>{const u=URL.createObjectURL(f),i=new Image;i.onload=()=>{const c=document.createElement('canvas'),s=Math.min(1,500/Math.max(i.width,i.height));c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.7))};i.onerror=()=>{URL.revokeObjectURL(u);r(im)};i.src=u});
const st=Math.max(0,parseInt($('#fe').value)||0),d={name:n,brand:$('#fm').value.trim(),cat:$('#fc').value,price:pc,promo:parseFloat($('#fpo').value)||null,min:parseInt($('#fmn').value)||0,sku:$('#fk').value.trim(),status:$('#fst').value,desc:$('#fd').value.trim(),img:im};
if(p){Object.assign(p,d);if(st!==p.stock)adj(p,st,'Ajuste manual','Edição do cadastro')}else{p={id:Math.max(0,...db.products.map(x=>x.id))+1,stock:0,...d};db.products.push(p);if(st)adj(p,st,'Entrada','Estoque inicial')}
if(p.stock===0&&p.status==='disponivel')p.status='indisponivel';sv();closeOv();admin();toast('Produto salvo')}
let dl=null;
const slugify=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
function openFromHash(){const m=location.hash.match(/^#produto=(.+)$/);if(!m)return;const p=db.products.find(x=>slugify(x.name)===m[1]);if(p)openP(p.id)}
const A={cart(){D.mode=D.mode==='done'?'cart':D.mode;cartUI();$('#dr').classList.add('on');syncLock()},close(){$('#dr').classList.remove('on');if(D.mode==='done')D.mode='cart';cartUI();syncLock()},
cat(v){F.cat=v;shell()},open:openP,add:id=>add(id),addq(id){add(id,Math.max(1,parseInt($('#pq').value)||1));closeOv()},x(){closeOv()},
 pqinc(){const i=$('#pq');i.value=Math.min(Number(i.max)||1,(parseInt(i.value)||1)+1)},
 pqdec(){const i=$('#pq');i.value=Math.max(1,(parseInt(i.value)||1)-1)},
 ship(){const v=($('#cep').value||'').replace(/\D/g,''),r=$('#shipres');r.textContent=v.length===8?`Entrega simulada em até 3 dias úteis para ${v.slice(0,5)}-${v.slice(5)}. Confirme o valor no WhatsApp.`:'Digite um CEP válido com 8 números.'},
 ptab(k){['desc','info'].forEach(x=>{const e=$('#p'+x);if(e)e.hidden=x!==k});document.querySelectorAll('.ptabs .chip').forEach(b=>b.classList.toggle('on',b.dataset.id===k))},
 buynow(id){add(id,Math.max(1,parseInt($('#pq').value)||1));closeOv();A.cart();A.form()},
inc:id=>add(id),dec(id){cart[id]=(cart[id]||1)-1;if(cart[id]<=0)delete cart[id];sv();cartUI()},rm(id){delete cart[id];sv();cartUI()},form(){if(!Object.keys(cart).filter(i=>P(i)&&cart[i]>0).length){toast('Seu carrinho está vazio');return}crossSell()},send,
 cross(id){add(id);crossSell(true)},crossDone(){closeOv(false);toForm()},crossBack(){closeOv();D.mode='cart';cartUI();$('#dr').classList.add('on');syncLock()},crossMore(){xopen=!xopen;const e=$('#xalts');if(e)e.hidden=!xopen},
 login(){if($('#pw').value==='admin123'){authed=true;admin()}else toast('Senha incorreta')},out(){authed=false;admin()},tab(k){T=k;dl=null;admin()},
 new:()=>form(),edit:form,save,
 stk(id){const p=P(id),n=parseInt($('#s'+id).value);if(isNaN(n)||n<0)return toast('Quantidade inválida');if(n!==p.stock){adj(p,n,'Ajuste manual','Ajuste no painel');sv()}admin()},
 del(id,t){if(dl!==id){dl=id;t.textContent='Confirmar exclusão?';return}db.products=db.products.filter(p=>p.id!=id);delete cart[id];dl=null;sv();admin();toast('Produto excluído')},
 ac(){const v=$('#nc').value.trim();if(!v||db.cats.includes(v))return toast('Informe uma categoria nova');db.cats.push(v);sv();admin()},dc(c){if(db.products.some(p=>p.cat===c))return toast('Há produtos nesta categoria');db.cats=db.cats.filter(x=>x!==c);sv();admin()},
 go(id){document.getElementById(id)?.scrollIntoView({behavior:'smooth'})},cat2(v){F.cat=v;shell();document.getElementById('catalogo').scrollIntoView({behavior:'smooth'})},
 cfg(){const v=$('#wn').value.replace(/\D/g,'');if(v.length<12)return toast('Use o formato 55 + DDD + número');db.wa=v;sv();toast('Salvo')},rst(){db=seed();cart={};dl=null;sv();admin();toast('Dados restaurados')}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t)A[t.dataset.a]?.(t.dataset.id,t);if(e.target.id==='ov')closeOv()});
const FOCUS='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!$('#ov').hidden)closeOv();else if($('#dr').classList.contains('on'))A.close();return}
 if(e.key!=='Tab'||$('#ov').hidden)return;
 const ov=$('#ov'),f=[...ov.querySelectorAll(FOCUS)].filter(el=>el.getClientRects().length&&!el.closest('[hidden]'));
 if(!f.length)return;
 const first=f[0],last=f[f.length-1];
 if(!ov.contains(document.activeElement)||(e.shiftKey&&document.activeElement===first)){e.preventDefault();(e.shiftKey?last:first).focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});
addEventListener('storage',e=>{if(e.key===K||e.key===K+'c'){db=ld(K,null)||seed();cart=ld(K+'c',{});cleanCart();D.mode='cart';route();toast('Dados atualizados em outra aba')}});
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.c;
if(c==='pst'){const p=P(t.dataset.id);if(!p)return;p.status=t.value;if(t.value==='disponivel'&&p.stock===0){p.status='indisponivel';toast('Sem estoque: continua indisponível')}sv();admin()}
if(c==='ost'){const o=db.orders.find(o=>o.n==t.dataset.id);if(o)setSt(o,t.value)}
if(t.id==='fb')F.brand=t.value,grid();if(t.id==='fp')F.price=t.value,grid();if(t.id==='fa')F.av=t.value,grid();if(t.id==='fs')F.sort=t.value,grid()});
$('#q').addEventListener('input',e=>{F.q=e.target.value;grid()});
function route(){const a=location.hash==='#admin';$('#store').hidden=a;$('#adm').hidden=!a;$('#dr').hidden=a;$('#dr').classList.remove('on');closeOv(false);if(a)admin();else{shell();openFromHash()}}
addEventListener('hashchange',route);route();