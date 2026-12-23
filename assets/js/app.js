/* GrillHub ordering app. Front-end demo: orders are saved in this browser only and nothing is sent anywhere. */
{
const D = window.GH;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = (id, w = 800) => { const m = innerWidth <= 640; return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${m ? Math.min(w, 800) : Math.min(w, 1600)}&q=${m ? 60 : 75}`; };
const money = n => `${Math.round(n).toLocaleString('en-US')} ${D.currency}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const byId = id => D.items.find(i => i.id === id);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('gh_' + k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('gh_' + k, JSON.stringify(v)); } catch (e) {} },
};
document.documentElement.classList.add('js');

/* ---------- images ---------- */
const hydrate = (root = document) => {
  $$('[data-bg]', root).forEach(el => el.style.setProperty('--bg', `url(${IMG(el.dataset.bg, 1800)})`));
  $$('img[data-src]', root).forEach(im => { im.src = IMG(im.dataset.src, +im.dataset.w || 700); im.loading = 'lazy'; im.removeAttribute('data-src'); });
};

/* ---------- state ---------- */
let cart = store.get('cart', []);          // [{key,id,qty,opts:{groupId: idx|[idx]},note,unit}]
let favs = new Set(store.get('favs', []));
let orders = store.get('orders', []);
let activeCat = 'all';
const saveCart = () => { store.set('cart', cart); renderBadges(); };

/* ---------- toast ---------- */
let tt;
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2200); };

/* ---------- deals ---------- */
$('#deals').innerHTML = D.deals.map((d, i) => `
  <article class="deal ${d.hot ? 'deal-hot' : ''}" data-bg="${d.img}">
    <div><span class="kicker">${d.kicker}</span><h3>${d.title}</h3>${d.sub ? `<small>${d.sub}</small>` : ''}<b class="deal-p">${money(d.price)}</b>
    <button class="btn btn-y btn-xs" data-deal="${i}">${d.cta}<svg class="ic"><use href="#i-arrow"/></svg></button></div>
  </article>`).join('');

/* ---------- menu ---------- */
const catIcon = c => `<svg class="ic"><use href="#i-${c}"/></svg>`;
$('#cats').innerHTML = [{id: 'all', name: 'All', icon: 'menu'}, ...D.cats].map(c =>
  `<button class="cat ${c.id === activeCat ? 'is-on' : ''}" role="tab" data-cat="${c.id}">${catIcon(c.icon)}<span>${c.name}</span></button>`).join('');

const card = (it, dark) => `
  <article class="card ${dark ? 'card-d' : ''} ${it.tag === 'Best Seller' && dark ? 'card-best' : ''}" data-item="${it.id}" tabindex="0" aria-label="${esc(it.name)}, ${money(it.price)}">
    <div class="card-img"><img src="${IMG(it.img, 600)}" alt="" loading="lazy">
      ${it.tag ? `<span class="tag">${it.tag === 'Best Seller' ? '<svg class="ic"><use href="#i-crown"/></svg>' : ''}${it.tag}</span>` : ''}
      <button class="fav ${favs.has(it.id) ? 'is-on' : ''}" data-fav="${it.id}" aria-label="Save ${esc(it.name)}" aria-pressed="${favs.has(it.id)}"><svg class="ic"><use href="#i-heart"/></svg></button>
    </div>
    <div class="card-b">
      <h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p>
      <div class="card-meta"><span class="rate"><svg class="ic"><use href="#i-star"/></svg>${it.rating}</span><span>${it.kcal} kcal</span></div>
      <div class="card-f"><b>${money(it.price)}</b>
        ${dark ? `<button class="btn btn-y btn-xs btn-full" data-add="${it.id}"><svg class="ic"><use href="#i-cart"/></svg>Add to Cart</button>`
               : `<button class="add" data-add="${it.id}" aria-label="Add ${esc(it.name)}"><svg class="ic"><use href="#i-plus"/></svg></button>`}
      </div>
    </div>
  </article>`;

const renderMenu = () => {
  const q = $('#q').value.trim().toLowerCase();
  const list = D.items.filter(i => (activeCat === 'all' || i.cat === activeCat) && (!q || (i.name + ' ' + i.desc).toLowerCase().includes(q)));
  $('#grid').innerHTML = list.map(i => card(i)).join('');
  $('#empty').hidden = !!list.length;
};
$('#cats').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]'); if (!b) return;
  activeCat = b.dataset.cat;
  $$('.cat').forEach(c => c.classList.toggle('is-on', c === b));
  renderMenu();
});
$('#q').addEventListener('input', renderMenu);
$('#sigGrid').innerHTML = D.items.filter(i => i.sig).map(i => card(i, true)).join('');

/* ---------- reviews ---------- */
$('#revRail').innerHTML = D.reviews.map(([n, t]) => `
  <figure class="rev"><span class="av">${n[0]}</span><div><b>${esc(n)}</b><span class="stars">★★★★★</span><blockquote>“${esc(t)}”</blockquote></div></figure>`).join('');
$$('[data-rev]').forEach(b => b.onclick = () => $('#revRail').scrollBy({left: +b.dataset.rev * $('#revRail').clientWidth * .7, behavior: 'smooth'}));

/* ---------- sheets ---------- */
const scrim = $('#scrim');
let openSheet = null, lastFocus = null;
const show = (id) => {
  if (openSheet && openSheet.id !== id) hide(true);
  const s = $('#' + id); lastFocus = document.activeElement;
  s.classList.add('is-open'); scrim.classList.add('is-open'); document.body.classList.add('lock');
  openSheet = s; $('#cartBar').hidden = true; setTimeout(() => (s.querySelector('[data-autofocus]') || s.querySelector('button,input,select'))?.focus(), 60);
};
const hide = (silent) => {
  if (!openSheet) return;
  openSheet.classList.remove('is-open'); openSheet = null;
  if (!silent) { scrim.classList.remove('is-open'); document.body.classList.remove('lock'); lastFocus?.focus?.(); }
  clearInterval(trackTimer);
  if (!silent) renderBadges();
};
scrim.onclick = () => hide();
document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
const sheetHead = (t, sub = '') => `<div class="sh-h"><div><h3>${t}</h3>${sub ? `<small>${sub}</small>` : ''}</div><button class="ico-btn" data-close aria-label="Close"><svg class="ic"><use href="#i-x"/></svg></button></div>`;

/* ---------- item customisation ---------- */
let draft = null;
const unitPrice = (it, opts) => {
  let p = it.price;
  (D.options[it.cat] || []).forEach(g => {
    const v = opts[g.id];
    if (g.type === 'one' && v != null) p += g.choices[v][1];
    if (g.type === 'many' && v) v.forEach(i => p += g.choices[i][1]);
  });
  return p;
};
const optText = (it, opts) => (D.options[it.cat] || []).flatMap(g => {
  const v = opts[g.id];
  if (g.type === 'one' && v != null && !(g.choices[v][1] === 0 && v === 0 && !g.required)) return [g.choices[v][0]];
  if (g.type === 'many' && v?.length) return v.map(i => g.choices[i][0]);
  return [];
}).join(' · ');

const openItem = (id, preset = {}) => {
  const it = byId(id); const groups = D.options[it.cat] || [];
  const opts = {}; groups.forEach(g => opts[g.id] = g.type === 'many' ? [] : (preset[g.id] ?? (g.required || g.type === 'one' ? 0 : null)));
  draft = {it, opts, qty: 1, note: ''};
  const s = $('#itemSheet');
  s.innerHTML = `
    <div class="it-img"><img src="${IMG(it.img, 900)}" alt="${esc(it.name)}"><button class="ico-btn it-x" data-close aria-label="Close"><svg class="ic"><use href="#i-x"/></svg></button></div>
    <div class="it-body">
      <h3>${esc(it.name)}</h3><p class="dim">${esc(it.desc)}</p>
      <div class="card-meta"><span class="rate"><svg class="ic"><use href="#i-star"/></svg>${it.rating}</span><span>${it.kcal} kcal</span><b>${money(it.price)}</b></div>
      ${groups.map(g => `
        <fieldset class="og"><legend>${g.name}<small>${g.required ? 'Required' : g.type === 'many' ? 'Optional · choose any' : 'Optional'}</small></legend>
        ${g.choices.map(([n, p], i) => `<label class="opt"><input type="${g.type === 'many' ? 'checkbox' : 'radio'}" name="${g.id}" value="${i}" ${g.type === 'one' && opts[g.id] === i ? 'checked' : ''}><span>${n}</span><em>${p ? '+' + money(p) : ''}</em></label>`).join('')}
        </fieldset>`).join('')}
      <label class="og note"><legend>Special instructions</legend><textarea id="itNote" rows="2" placeholder="e.g. no onions, sauce on the side"></textarea></label>
    </div>
    <div class="it-foot">
      <div class="qty"><button data-q="-1" aria-label="Less"><svg class="ic"><use href="#i-minus"/></svg></button><b id="itQty">1</b><button data-q="1" aria-label="More"><svg class="ic"><use href="#i-plus"/></svg></button></div>
      <button class="btn btn-y it-add" id="itAdd">Add to cart · <span id="itTot"></span></button>
    </div>`;
  const upd = () => { $('#itTot').textContent = money(unitPrice(it, draft.opts) * draft.qty); $('#itQty').textContent = draft.qty; };
  s.querySelectorAll('.og input').forEach(inp => inp.onchange = () => {
    const g = groups.find(x => x.id === inp.name);
    draft.opts[g.id] = g.type === 'many' ? $$(`input[name="${g.id}"]:checked`, s).map(x => +x.value) : +inp.value;
    upd();
  });
  s.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { draft.qty = Math.max(1, Math.min(20, draft.qty + +b.dataset.q)); upd(); });
  $('#itAdd').onclick = () => {
    const note = $('#itNote').value.trim();
    const key = it.id + '|' + JSON.stringify(draft.opts) + '|' + note;
    const ex = cart.find(c => c.key === key);
    ex ? ex.qty += draft.qty : cart.push({key, id: it.id, qty: draft.qty, opts: draft.opts, note});
    saveCart(); hide(); toast(`${it.name} added to cart`);
  };
  upd(); show('itemSheet');
};

/* ---------- cart ---------- */
const lineUnit = l => unitPrice(byId(l.id), l.opts);
const subtotal = () => cart.reduce((s, l) => s + lineUnit(l) * l.qty, 0);
const count = () => cart.reduce((s, l) => s + l.qty, 0);
const renderBadges = () => {
  const n = count();
  ['#cartBadge', '#tabBadge'].forEach(s => { $(s).textContent = n; $(s).classList.toggle('is-on', n > 0); });
  $('#cartBar').hidden = !n || !!openSheet;
  $('#cbN').textContent = n; $('#cbT').textContent = money(subtotal());
  $('#ordDot').hidden = !orders.some(o => stage(o) < 4);
};
const renderCart = () => {
  const s = $('#cartSheet');
  if (!cart.length) {
    s.innerHTML = sheetHead('Your Cart') + `<div class="blank"><svg class="ic"><use href="#i-cart"/></svg><b>Your cart is empty</b><p class="dim">Add something tasty from the menu.</p><button class="btn btn-y" data-close data-goto="menu">Browse Menu</button></div>`;
    return;
  }
  const sub = subtotal();
  s.innerHTML = sheetHead('Your Cart', `${count()} item${count() > 1 ? 's' : ''} · GrillHub`) + `
    <div class="sh-body">
      ${cart.map((l, i) => { const it = byId(l.id); const o = optText(it, l.opts); return `
        <div class="line"><img src="${IMG(it.img, 200)}" alt="">
          <div class="line-m"><b>${esc(it.name)}</b>${o ? `<small>${esc(o)}</small>` : ''}${l.note ? `<small class="nt">“${esc(l.note)}”</small>` : ''}<span>${money(lineUnit(l) * l.qty)}</span></div>
          <div class="qty qty-s"><button data-l="${i}" data-d="-1" aria-label="Less">${l.qty === 1 ? '<svg class="ic"><use href="#i-trash"/></svg>' : '<svg class="ic"><use href="#i-minus"/></svg>'}</button><b>${l.qty}</b><button data-l="${i}" data-d="1" aria-label="More"><svg class="ic"><use href="#i-plus"/></svg></button></div>
        </div>`; }).join('')}
      <button class="lnk-y" data-close data-goto="menu"><svg class="ic"><use href="#i-plus"/></svg>Add more items</button>
      ${sub < D.freeDeliveryOver ? `<div class="hint"><svg class="ic"><use href="#i-truck"/></svg>Add ${money(D.freeDeliveryOver - sub)} more for free delivery</div>` : `<div class="hint ok"><svg class="ic"><use href="#i-check"/></svg>You've unlocked free delivery!</div>`}
    </div>
    <div class="sh-foot"><div class="tot"><span>Subtotal</span><b>${money(sub)}</b></div>
      ${sub < D.minOrder ? `<p class="dim sm">Minimum order is ${money(D.minOrder)}</p>` : ''}
      <button class="btn btn-y btn-full" id="toCheckout" ${sub < D.minOrder ? 'disabled' : ''}>Checkout<svg class="ic"><use href="#i-arrow"/></svg></button></div>`;
  s.querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
    const l = cart[+b.dataset.l]; l.qty += +b.dataset.d;
    if (l.qty < 1) cart.splice(+b.dataset.l, 1);
    saveCart(); renderCart();
  });
  $('#toCheckout')?.addEventListener('click', openCheckout);
};

/* ---------- checkout ---------- */
let co = {mode: 'delivery', when: 'asap', pay: 'cash', promo: ''};
const fees = () => {
  const sub = subtotal();
  const delivery = co.mode === 'delivery' ? (sub >= D.freeDeliveryOver ? 0 : D.deliveryFee) : 0;
  const service = Math.round(sub * D.serviceFee);
  const disc = co.promo ? Math.round(sub * D.promo[co.promo]) : 0;
  return {sub, delivery, service, disc, total: sub + delivery + service - disc};
};
const slots = () => { const out = [], d = new Date(); d.setMinutes(Math.ceil(d.getMinutes() / 15) * 15 + 45, 0, 0); for (let i = 0; i < 12; i++) { out.push(d.toTimeString().slice(0, 5)); d.setMinutes(d.getMinutes() + 15); } return out; };
const openCheckout = () => {
  const saved = store.get('profile', {});
  const s = $('#checkoutSheet');
  s.innerHTML = sheetHead('Checkout', 'Demo store: no real order or payment is made') + `
    <form class="sh-body co" id="coForm" novalidate>
      <div class="seg" role="radiogroup" aria-label="Order type">
        <label><input type="radio" name="mode" value="delivery" ${co.mode === 'delivery' ? 'checked' : ''}><span><svg class="ic"><use href="#i-bike"/></svg>Delivery<small>30–40 min</small></span></label>
        <label><input type="radio" name="mode" value="pickup" ${co.mode === 'pickup' ? 'checked' : ''}><span><svg class="ic"><use href="#i-basket"/></svg>Pickup<small>15–20 min</small></span></label>
      </div>
      <h4>Your details</h4>
      <div class="row2">
        <label class="fl"><span>Full name *</span><input id="coName" value="${esc(saved.name || '')}" autocomplete="name"></label>
        <label class="fl"><span>Mobile number *</span><input id="coPhone" type="tel" value="${esc(saved.phone || '')}" placeholder="01xxxxxxxxx" autocomplete="tel"></label>
      </div>
      <div id="addrBox" ${co.mode === 'pickup' ? 'hidden' : ''}>
        <h4>Delivery address</h4>
        <div class="row2">
          <label class="fl"><span>Area *</span><select id="coArea"><option value="">Choose area</option>${['Nasr City', 'Heliopolis', 'New Cairo', 'Maadi', 'Zamalek', 'Dokki', 'Mohandessin', 'Sheikh Zayed', '6th of October'].map(a => `<option ${saved.area === a ? 'selected' : ''}>${a}</option>`).join('')}</select></label>
          <label class="fl"><span>Street & building *</span><input id="coStreet" value="${esc(saved.street || '')}" autocomplete="street-address"></label>
          <label class="fl"><span>Floor / Apartment</span><input id="coApt" value="${esc(saved.apt || '')}"></label>
          <label class="fl"><span>Landmark</span><input id="coLm" value="${esc(saved.lm || '')}" placeholder="Optional"></label>
        </div>
      </div>
      <div id="pickBox" ${co.mode === 'delivery' ? 'hidden' : ''}><div class="hint"><svg class="ic"><use href="#i-pin"/></svg>Pick up from GrillHub, 123 Food Street, Cairo</div></div>
      <h4>When?</h4>
      <div class="seg seg-s">
        <label><input type="radio" name="when" value="asap" ${co.when === 'asap' ? 'checked' : ''}><span>As soon as possible</span></label>
        <label><input type="radio" name="when" value="later" ${co.when === 'later' ? 'checked' : ''}><span>Schedule for later</span></label>
      </div>
      <label class="fl" id="slotBox" ${co.when === 'asap' ? 'hidden' : ''}><span>Time today</span><select id="coSlot">${slots().map(t => `<option>${t}</option>`).join('')}</select></label>
      <h4>Payment</h4>
      <div class="pays">
        <label class="pay"><input type="radio" name="pay" value="cash" ${co.pay === 'cash' ? 'checked' : ''}><svg class="ic"><use href="#i-cash"/></svg><span><b>Cash on delivery</b><small>Pay when your order arrives</small></span></label>
        <label class="pay"><input type="radio" name="pay" value="card" ${co.pay === 'card' ? 'checked' : ''}><svg class="ic"><use href="#i-card"/></svg><span><b>Credit / debit card</b><small>Not available in the demo</small></span></label>
        <label class="pay"><input type="radio" name="pay" value="wallet" ${co.pay === 'wallet' ? 'checked' : ''}><svg class="ic"><use href="#i-phone"/></svg><span><b>Mobile wallet</b><small>Not available in the demo</small></span></label>
      </div>
      <p class="demo" id="payNote" ${co.pay === 'cash' ? 'hidden' : ''}>Online payment is switched off in this demo store, so no card or wallet details are collected. Choose cash on delivery to place your order.</p>
      <h4>Promo code</h4>
      <div class="promo"><svg class="ic"><use href="#i-tag"/></svg><input id="coPromo" value="${esc(co.promo)}" placeholder="Try GRILL20" autocapitalize="characters"><button type="button" id="coApply">Apply</button></div>
      <p class="msg" id="promoOut"></p>
      <div class="summary" id="coSum"></div>
      <p class="msg" id="coOut" role="alert"></p>
    </form>
    <div class="sh-foot"><button class="btn btn-y btn-full" id="coPlace" form="coForm">Place Order · <span id="coTot"></span></button></div>`;
  const sum = () => {
    const f = fees();
    $('#coSum').innerHTML = `
      <div><span>Subtotal</span><b>${money(f.sub)}</b></div>
      ${co.mode === 'delivery' ? `<div><span>Delivery fee</span><b>${f.delivery ? money(f.delivery) : 'Free'}</b></div>` : ''}
      <div><span>Service fee</span><b>${money(f.service)}</b></div>
      ${f.disc ? `<div class="ok"><span>Discount (${co.promo})</span><b>−${money(f.disc)}</b></div>` : ''}
      <div class="grand"><span>Total</span><b>${money(f.total)}</b></div>`;
    $('#coTot').textContent = money(f.total);
    $('#coPlace').disabled = co.pay !== 'cash';
  };
  const form = $('#coForm');
  form.addEventListener('change', e => {
    const n = e.target.name;
    if (n === 'mode') { co.mode = e.target.value; $('#addrBox').hidden = co.mode === 'pickup'; $('#pickBox').hidden = co.mode === 'delivery'; }
    if (n === 'when') { co.when = e.target.value; $('#slotBox').hidden = co.when === 'asap'; }
    if (n === 'pay') { co.pay = e.target.value; $('#payNote').hidden = co.pay === 'cash'; }
    sum();
  });
  $('#coApply').onclick = () => {
    const v = $('#coPromo').value.trim().toUpperCase(), o = $('#promoOut');
    if (D.promo[v]) { co.promo = v; o.className = 'msg is-ok'; o.textContent = `${D.promo[v] * 100}% off applied`; }
    else { co.promo = ''; o.className = 'msg is-err'; o.textContent = v ? 'This code is not valid' : 'Enter a code'; }
    sum();
  };
  form.onsubmit = e => {
    e.preventDefault();
    const o = $('#coOut'), v = id => $(id).value.trim();
    const err = v('#coName').length < 3 ? 'Please enter your full name.'
      : !/^01[0125]\d{8}$/.test(v('#coPhone').replace(/\D/g, '')) ? 'Enter an 11-digit Egyptian mobile number starting with 01.'
      : co.mode === 'delivery' && !v('#coArea') ? 'Choose your area.'
      : co.mode === 'delivery' && v('#coStreet').length < 4 ? 'Enter your street and building.'
      : co.pay !== 'cash' ? 'Online payment is not available in the demo.' : '';
    if (err) { o.className = 'msg is-err'; o.textContent = err; return; }
    store.set('profile', {name: v('#coName'), phone: v('#coPhone'), area: $('#coArea').value, street: v('#coStreet'), apt: v('#coApt'), lm: v('#coLm')});
    const f = fees();
    const order = {
      no: 'GH-' + String(Date.now()).slice(-6), at: Date.now(), mode: co.mode,
      when: co.when === 'later' ? $('#coSlot').value : null,
      name: v('#coName'), addr: co.mode === 'delivery' ? `${v('#coStreet')}${v('#coApt') ? ', ' + v('#coApt') : ''}, ${$('#coArea').value}` : 'Pickup · 123 Food Street',
      lines: cart.map(l => ({name: byId(l.id).name, img: byId(l.id).img, qty: l.qty, opts: optText(byId(l.id), l.opts), total: lineUnit(l) * l.qty})),
      ...f, promo: co.promo,
    };
    orders.unshift(order); store.set('orders', orders.slice(0, 20));
    cart = []; co.promo = ''; saveCart();
    openTrack(order.no);
  };
  sum(); show('checkoutSheet');
};

/* ---------- orders + tracking ---------- */
/* demo timeline (minutes after placing): confirmed 0, preparing 1, on the way 3, delivered 6 */
const STAGES = [['Order placed', 'i-receipt'], ['Confirmed', 'i-check'], ['Preparing', 'i-chef'], ['On the way', 'i-bike'], ['Delivered', 'i-smile']];
const PICK = [['Order placed', 'i-receipt'], ['Confirmed', 'i-check'], ['Preparing', 'i-chef'], ['Ready for pickup', 'i-basket'], ['Picked up', 'i-smile']];
const stage = o => { const m = (Date.now() - o.at) / 60000; return m < .25 ? 0 : m < 1 ? 1 : m < 3 ? 2 : m < 6 ? 3 : 4; };
let trackTimer;
const openTrack = no => {
  const o = orders.find(x => x.no === no); if (!o) return;
  const s = $('#ordersSheet');
  const draw = () => {
    const st = stage(o), steps = o.mode === 'pickup' ? PICK : STAGES;
    const left = Math.max(0, Math.ceil(6 - (Date.now() - o.at) / 60000));
    s.innerHTML = sheetHead(`Order ${o.no}`, new Date(o.at).toLocaleString('en-GB', {dateStyle: 'medium', timeStyle: 'short'})) + `
      <div class="sh-body">
        <div class="eta ${st === 4 ? 'done' : ''}"><svg class="ic"><use href="#${steps[st][1]}"/></svg><div><small>${st === 4 ? 'Enjoy your meal!' : o.when ? 'Scheduled for ' + o.when : 'Estimated arrival'}</small><b>${st === 4 ? steps[4][0] : o.when ? steps[st][0] : left + ' min'}</b></div></div>
        <ol class="track">${steps.map((x, i) => `<li class="${i < st ? 'done' : i === st ? 'now' : ''}"><i><svg class="ic"><use href="#${i < st ? 'i-check' : x[1]}"/></svg></i><span>${x[0]}</span></li>`).join('')}</ol>
        <p class="dim sm">Demo tracking: the status moves forward automatically over a few minutes.</p>
        <h4>${o.mode === 'pickup' ? 'Pickup' : 'Delivering to'}</h4><p class="addr"><svg class="ic"><use href="#i-pin"/></svg>${esc(o.addr)}</p>
        <h4>Items</h4>
        ${o.lines.map(l => `<div class="line line-ro"><img src="${IMG(l.img, 200)}" alt=""><div class="line-m"><b>${l.qty}× ${esc(l.name)}</b>${l.opts ? `<small>${esc(l.opts)}</small>` : ''}</div><span>${money(l.total)}</span></div>`).join('')}
        <div class="summary">
          <div><span>Subtotal</span><b>${money(o.sub)}</b></div>${o.mode === 'delivery' ? `<div><span>Delivery</span><b>${o.delivery ? money(o.delivery) : 'Free'}</b></div>` : ''}
          <div><span>Service fee</span><b>${money(o.service)}</b></div>${o.disc ? `<div class="ok"><span>Discount</span><b>−${money(o.disc)}</b></div>` : ''}
          <div class="grand"><span>Total · Cash</span><b>${money(o.total)}</b></div>
        </div>
      </div>
      <div class="sh-foot two"><button class="btn btn-line" id="allOrders">All orders</button><button class="btn btn-y" id="reorder">Reorder</button></div>`;
    $('#allOrders').onclick = renderOrders;
    $('#reorder').onclick = () => reorder(o);
    renderBadges();
  };
  draw(); show('ordersSheet');
  clearInterval(trackTimer); trackTimer = setInterval(() => openSheet?.id === 'ordersSheet' && $('#allOrders') ? draw() : clearInterval(trackTimer), 5000);
};
const reorder = o => {
  o.lines.forEach(l => { const it = D.items.find(i => i.name === l.name); if (it) { const opts = {}; (D.options[it.cat] || []).forEach(g => opts[g.id] = g.type === 'many' ? [] : (g.required ? 0 : null)); cart.push({key: it.id + Math.random(), id: it.id, qty: l.qty, opts, note: ''}); } });
  saveCart(); toast('Items added to your cart'); renderCart(); show('cartSheet');
};
const renderOrders = () => {
  clearInterval(trackTimer);
  const s = $('#ordersSheet');
  s.innerHTML = sheetHead('My Orders') + (orders.length ? `<div class="sh-body">${orders.map(o => {
    const st = stage(o), steps = o.mode === 'pickup' ? PICK : STAGES;
    return `<button class="ord" data-track="${o.no}"><div><b>${o.no}</b><small>${new Date(o.at).toLocaleString('en-GB', {dateStyle: 'medium', timeStyle: 'short'})} · ${o.lines.reduce((a, l) => a + l.qty, 0)} items</small></div><span class="pill ${st === 4 ? 'pill-ok' : ''}">${steps[st][0]}</span><b>${money(o.total)}</b></button>`;
  }).join('')}</div>` : `<div class="blank"><svg class="ic"><use href="#i-receipt"/></svg><b>No orders yet</b><p class="dim">Your orders and live tracking will appear here.</p><button class="btn btn-y" data-close data-goto="menu">Start an order</button></div>`);
  s.querySelectorAll('[data-track]').forEach(b => b.onclick = () => openTrack(b.dataset.track));
  show('ordersSheet');
};

/* ---------- story ---------- */
const openStory = () => {
  $('#storySheet').innerHTML = `
    <div class="it-img"><img src="${IMG('1508615263227-c5d58c1e5821', 900)}" alt="Meat grilling over fire"><button class="ico-btn it-x" data-close aria-label="Close"><svg class="ic"><use href="#i-x"/></svg></button></div>
    <div class="it-body"><span class="kicker kd">Our story</span><h3>Grilled with passion since day one</h3>
      <p class="dim">GrillHub started as a small grill with one promise: real ingredients and burgers that make people happy. We smash fresh beef every morning, bake our buns daily, and make every sauce in-house.</p>
      <p class="dim">Today we serve thousands of happy customers, but the recipe hasn't changed: good food, good mood.</p>
      <a href="#menu" class="btn btn-y" data-close>See the menu<svg class="ic"><use href="#i-arrow"/></svg></a></div>`;
  show('storySheet');
};

/* ---------- global clicks ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const fav = t.closest('[data-fav]');
  if (fav) {
    e.stopPropagation(); const id = fav.dataset.fav;
    favs.has(id) ? favs.delete(id) : favs.add(id); store.set('favs', [...favs]);
    $$(`[data-fav="${id}"]`).forEach(b => { b.classList.toggle('is-on', favs.has(id)); b.setAttribute('aria-pressed', favs.has(id)); });
    toast(favs.has(id) ? 'Saved to favourites' : 'Removed from favourites'); return;
  }
  const add = t.closest('[data-add]'); if (add) { e.stopPropagation(); openItem(add.dataset.add); return; }
  const deal = t.closest('[data-deal]'); if (deal) { const d = D.deals[+deal.dataset.deal]; openItem(d.item, d.preset); return; }
  const item = t.closest('[data-item]'); if (item) { openItem(item.dataset.item); return; }
  if (t.closest('[data-close]')) { const go = t.closest('[data-goto]'); hide(); if (go) location.hash = go.dataset.goto; renderBadges(); return; }
  const op = t.closest('[data-open]');
  if (op) {
    const w = op.dataset.open;
    if (w === 'cart') { renderCart(); show('cartSheet'); }
    if (w === 'orders') orders.length && stage(orders[0]) < 4 ? openTrack(orders[0].no) : renderOrders();
    if (w === 'story') openStory();
    if (w === 'search') { location.hash = 'menu'; setTimeout(() => $('#q').focus(), 350); }
    renderBadges();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-item]')) openItem(e.target.dataset.item); });

/* ---------- reservation + newsletter (demo) ---------- */
const rt = $('#rTime'); for (let h = 12; h <= 23; h++) ['00', '30'].forEach(m => rt.insertAdjacentHTML('beforeend', `<option>${h}:${m}</option>`));
$('#rDate').min = new Date().toISOString().slice(0, 10);
$('#resForm').onsubmit = e => {
  e.preventDefault(); const o = $('#rOut'), v = id => $(id).value.trim();
  const err = v('#rFirst').length < 2 ? 'Please enter your first name.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('#rEmail')) ? 'Please enter a valid email.' : v('#rPhone').replace(/\D/g, '').length < 8 ? 'Please enter your phone number.' : !v('#rDate') ? 'Choose a date.' : !v('#rTime') ? 'Choose a time.' : !v('#rPpl') ? 'How many people?' : '';
  o.className = 'msg ' + (err ? 'is-err' : 'is-ok');
  o.textContent = err || `Table for ${v('#rPpl')} booked on ${new Date(v('#rDate')).toLocaleDateString('en-GB', {weekday: 'short', day: 'numeric', month: 'short'})} at ${v('#rTime')}. See you soon, ${v('#rFirst')}!`;
  if (!err) e.target.reset();
};
$('#nlForm').onsubmit = e => {
  e.preventDefault(); const o = $('#nlOut'); const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#nlEmail').value.trim());
  o.className = 'msg ' + (ok ? 'is-ok' : 'is-err'); o.textContent = ok ? 'Subscribed. Deals are on the way!' : 'Enter a valid email.'; if (ok) e.target.reset();
};

/* ---------- header, tabbar ---------- */
const hd = $('#hd');
addEventListener('scroll', () => {
  hd.classList.toggle('is-stuck', scrollY > 30);
  const inMenu = $('#menu').getBoundingClientRect().top < 200 && $('#sig').getBoundingClientRect().top > 200;
  $$('.tabbar [data-tab]').forEach(a => a.classList.toggle('is-on', a.dataset.tab === (inMenu ? 'menu' : 'home')));
}, {passive: true});
$('#yr').textContent = new Date().getFullYear();

renderMenu(); hydrate(); renderBadges();
if (location.hash === '#orders') renderOrders();
}
