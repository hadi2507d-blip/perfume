/* =========================================================
   AURO — Luxury Perfume Website — script.js
   Vanilla JS. All state kept in-memory (no localStorage).
   ========================================================= */

(() => {
  'use strict';

  /* ---------- Product Data ---------- */
  const PRODUCTS = [
    { id:1, brand:'AURO Signature', name:'Nocturne Oud', category:'luxury', gender:'Unisex', price:249, oldPrice:299, rating:5, reviews:128, stock:6, badge:'new', desc:'A midnight composition of black oud, smoked amber and a whisper of saffron, aged in cedar casks for depth.', notes:{top:['Saffron','Bergamot'],middle:['Black Oud','Rose'],base:['Amber','Musk']}, size:'100ml', longevity:'10-12 hrs', projection:'Heavy', season:'Fall / Winter', occasion:'Evening' },
    { id:2, brand:'AURO Blanc', name:'Ivory Musk', category:'women', gender:'Women', price:159, oldPrice:null, rating:4.5, reviews:94, stock:18, badge:null, desc:'Clean white florals layered over soft musk — quiet confidence in a bottle.', notes:{top:['Bergamot','Pear'],middle:['Jasmine','Peony'],base:['White Musk','Sandalwood']}, size:'75ml', longevity:'6-8 hrs', projection:'Moderate', season:'Spring / Summer', occasion:'Daily' },
    { id:3, brand:'AURO Homme', name:'Cedar & Steel', category:'men', gender:'Men', price:189, oldPrice:219, rating:4.8, reviews:210, stock:22, badge:'sale', desc:'Sharp cedarwood and metallic accord for the man who arrives before he speaks.', notes:{top:['Grapefruit','Pepper'],middle:['Cedar','Lavender'],base:['Vetiver','Leather']}, size:'100ml', longevity:'8-10 hrs', projection:'Strong', season:'All Season', occasion:'Business' },
    { id:4, brand:'AURO Orient', name:'Zafran Al Layl', category:'arabic', gender:'Unisex', price:279, oldPrice:null, rating:5, reviews:76, stock:9, badge:'new', desc:'A rich Arabian attar of saffron, rose and oud — traditional perfumery reimagined.', notes:{top:['Saffron','Cardamom'],middle:['Rose','Oud'],base:['Amber','Musk']}, size:'50ml', longevity:'12+ hrs', projection:'Heavy', season:'All Season', occasion:'Special Occasion' },
    { id:5, brand:'AURO Rare', name:'Golden Amber Reserve', category:'limited', gender:'Unisex', price:349, oldPrice:null, rating:5, reviews:41, stock:3, badge:'new', desc:'Limited to 500 individually numbered bottles. A rare amber reserve aged three years.', notes:{top:['Orange Blossom'],middle:['Amber','Incense'],base:['Vanilla','Oud']}, size:'100ml', longevity:'10+ hrs', projection:'Heavy', season:'Fall / Winter', occasion:'Evening' },
    { id:6, brand:'AURO Blanc', name:'Rose Nectar', category:'women', gender:'Women', price:169, oldPrice:189, rating:4.6, reviews:132, stock:15, badge:'sale', desc:'Bulgarian rose and honeyed nectar for an everyday signature scent.', notes:{top:['Litchi','Mandarin'],middle:['Rose','Honey'],base:['Musk','Cedar']}, size:'75ml', longevity:'6-8 hrs', projection:'Moderate', season:'Spring', occasion:'Daily' },
    { id:7, brand:'AURO Homme', name:'Vetiver Noir', category:'men', gender:'Men', price:199, oldPrice:null, rating:4.7, reviews:88, stock:0, badge:null, desc:'Smoky vetiver and dark woods, for evenings that run late.', notes:{top:['Black Pepper'],middle:['Vetiver','Tobacco'],base:['Patchouli','Leather']}, size:'100ml', longevity:'8-10 hrs', projection:'Strong', season:'Fall / Winter', occasion:'Evening' },
    { id:8, brand:'AURO Fresh', name:'Citrus Veil Mist', category:'mist', gender:'Unisex', price:59, oldPrice:69, rating:4.3, reviews:154, stock:40, badge:'sale', desc:'A light body mist of citrus and clean musk. Perfect for layering.', notes:{top:['Lemon','Grapefruit'],middle:['Neroli'],base:['White Musk']}, size:'200ml', longevity:'3-4 hrs', projection:'Light', season:'Summer', occasion:'Daily' },
    { id:9, brand:'AURO Atelier', name:'The Gift Atelier Trio', category:'giftsets', gender:'Unisex', price:299, oldPrice:349, rating:4.9, reviews:37, stock:11, badge:'sale', desc:'Three signature 30ml bottles, hand-boxed and engraved. Our most gifted set.', notes:{top:['Bergamot','Saffron'],middle:['Rose','Oud'],base:['Amber','Musk']}, size:'3 x 30ml', longevity:'Varies', projection:'Varies', season:'All Season', occasion:'Gifting' },
    { id:10, brand:'AURO Orient', name:'Amberwood Attar', category:'arabic', gender:'Unisex', price:229, oldPrice:null, rating:4.8, reviews:64, stock:14, badge:null, desc:'Oil-based attar of amberwood and spice, alcohol free, for lasting warmth.', notes:{top:['Cinnamon'],middle:['Amberwood'],base:['Oud','Vanilla']}, size:'12ml', longevity:'12+ hrs', projection:'Moderate', season:'Winter', occasion:'Special Occasion' },
    { id:11, brand:'AURO Signature', name:'Velvet Tobacco', category:'luxury', gender:'Men', price:259, oldPrice:null, rating:4.9, reviews:59, stock:8, badge:null, desc:'Rich tobacco leaf and dark honey wrapped in cedar smoke.', notes:{top:['Cognac'],middle:['Tobacco Leaf','Cinnamon'],base:['Honey','Cedar']}, size:'100ml', longevity:'10-12 hrs', projection:'Strong', season:'Fall / Winter', occasion:'Evening' },
    { id:12, brand:'AURO Fresh', name:'Aqua Bloom Mist', category:'mist', gender:'Women', price:55, oldPrice:null, rating:4.2, reviews:71, stock:33, badge:null, desc:'Watery florals with a soft marine breeze. Light and clean for daily wear.', notes:{top:['Sea Salt'],middle:['Water Lily'],base:['White Musk']}, size:'200ml', longevity:'3-4 hrs', projection:'Light', season:'Summer', occasion:'Daily' },
  ];

  const BOTTLE_SVG = `<svg viewBox="0 0 200 420"><use href="#bottle-template"></use></svg>`;

  /* ---------- State (in-memory only) ---------- */
  let cart = [];      // { id, qty }
  let wishlist = [];  // [id, id...]
  let currentFilter = 'all';
  let currentSort = 'featured';
  let couponApplied = false;

  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
  const byId = id => PRODUCTS.find(p => p.id === id);
  const money = n => `$${n.toFixed(2)}`;

  /* ---------- Preloader ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => $('#preloader').classList.add('hide'), 600);
  });

  /* ---------- Custom Cursor ---------- */
  const cursorDot = $('#cursorDot'), cursorRing = $('#cursorRing');
  if (window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', e => {
      cursorDot.style.left = e.clientX + 'px'; cursorDot.style.top = e.clientY + 'px';
      cursorRing.style.left = e.clientX + 'px'; cursorRing.style.top = e.clientY + 'px';
    });
    $$('a, button, .product-card, .cat-card, input, select, textarea').forEach(() => {});
    document.addEventListener('mouseover', e => {
      if (e.target.closest('a, button, .product-card, .cat-card')) {
        cursorRing.style.width = '54px'; cursorRing.style.height = '54px'; cursorRing.style.borderColor = 'var(--gold)';
      }
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest('a, button, .product-card, .cat-card')) {
        cursorRing.style.width = '34px'; cursorRing.style.height = '34px'; cursorRing.style.borderColor = 'var(--gold-dim)';
      }
    });
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function showToast(msg, icon='fa-circle-check') {
    const toast = $('#toast');
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${msg}</span>`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Nav: mobile menu ---------- */
  const hamburger = $('#hamburger'), navLinks = $('#navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  $$('.nav-link').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    $$('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  }));

  /* ---------- Search overlay ---------- */
  const searchOverlay = $('#searchOverlay');
  $('#searchTrigger').addEventListener('click', () => { searchOverlay.classList.add('open'); $('#searchInput').focus(); });
  $('#closeSearch').addEventListener('click', () => searchOverlay.classList.remove('open'));
  $('#searchInput').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    const results = $('#searchResults');
    if (!q) { results.innerHTML = ''; return; }
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.includes(q));
    results.innerHTML = matches.length ? matches.map(p => `
      <div class="search-result-item" data-id="${p.id}">
        ${BOTTLE_SVG}
        <div><h4 style="color:var(--white);font-size:.95rem">${p.name}</h4><p style="font-size:.75rem;color:var(--gray-dim)">${p.brand} — ${money(p.price)}</p></div>
      </div>`).join('') : `<p style="text-align:center;color:var(--gray-dim);padding:20px">No fragrances found.</p>`;
    $$('.search-result-item', results).forEach(el => el.addEventListener('click', () => {
      searchOverlay.classList.remove('open');
      openQuickView(Number(el.dataset.id));
    }));
  });
  $$('.search-suggest span').forEach(s => s.addEventListener('click', () => {
    $('#searchInput').value = s.textContent;
    $('#searchInput').dispatchEvent(new Event('input'));
  }));

  /* ---------- Product Card Rendering ---------- */
  function badgeHTML(p) {
    if (p.stock === 0) return `<span class="badge-outofstock">Sold Out</span>`;
    if (p.badge === 'new') return `<span class="badge-new">New</span>`;
    if (p.badge === 'sale') return `<span class="badge-sale">Sale</span>`;
    return '';
  }
  function stockHTML(p) {
    if (p.stock === 0) return `<p class="card-stock out">Out of Stock</p>`;
    if (p.stock <= 6) return `<p class="card-stock low">Only ${p.stock} left</p>`;
    return `<p class="card-stock">In Stock</p>`;
  }
  function starsHTML(rating) {
    const full = Math.floor(rating), half = rating % 1 >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '');
  }
  function cardTemplate(p) {
    const wished = wishlist.includes(p.id);
    return `
    <div class="product-card" data-id="${p.id}" data-category="${p.category}">
      <div class="card-inner">
        <div class="card-face card-front">
          <div class="card-badges">${badgeHTML(p)}</div>
          <button class="card-quick" data-action="quickview" data-id="${p.id}" aria-label="Quick view"><i class="fa-solid fa-eye"></i></button>
          <div class="card-img-wrap">${BOTTLE_SVG}</div>
          <div class="card-info">
            <p class="card-brand">${p.brand}</p>
            <h3 class="card-name">${p.name}</h3>
            <p class="card-rating">${starsHTML(p.rating)} <span>(${p.reviews})</span></p>
            <div class="card-price">
              <span class="price-now">${money(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>` : ''}
            </div>
            ${stockHTML(p)}
            <div class="card-actions">
              <button data-action="add-cart" data-id="${p.id}" ${p.stock===0?'disabled':''}><i class="fa-solid fa-bag-shopping"></i> Add</button>
              <button class="wish-btn ${wished?'active':''}" data-action="toggle-wish" data-id="${p.id}"><i class="fa-${wished?'solid':'regular'} fa-heart"></i></button>
            </div>
          </div>
        </div>
        <div class="card-face card-back">
          <h3 class="back-title">${p.name}</h3>
          <p>${p.desc}</p>
          <h4>Fragrance Notes</h4>
          <div class="notes-row">
            ${[...p.notes.top,...p.notes.middle,...p.notes.base].map(n=>`<span>${n}</span>`).join('')}
          </div>
          <div class="spec-grid">
            <div><span>Bottle Size</span><b>${p.size}</b></div>
            <div><span>Longevity</span><b>${p.longevity}</b></div>
            <div><span>Projection</span><b>${p.projection}</b></div>
            <div><span>Gender</span><b>${p.gender}</b></div>
            <div><span>Season</span><b>${p.season}</b></div>
            <div><span>Occasion</span><b>${p.occasion}</b></div>
          </div>
          <div class="card-actions">
            <button data-action="add-cart" data-id="${p.id}" ${p.stock===0?'disabled':''}><i class="fa-solid fa-bag-shopping"></i> Add</button>
            <button class="wish-btn ${wished?'active':''}" data-action="toggle-wish" data-id="${p.id}"><i class="fa-${wished?'solid':'regular'} fa-heart"></i></button>
          </div>
        </div>
      </div>
    </div>`;
  }

  function sortedProducts(list) {
    const arr = [...list];
    if (currentSort === 'price-asc') arr.sort((a,b) => a.price - b.price);
    else if (currentSort === 'price-desc') arr.sort((a,b) => b.price - a.price);
    else if (currentSort === 'rating') arr.sort((a,b) => b.rating - a.rating);
    return arr;
  }

  function renderShopGrid() {
    const grid = $('#productGrid');
    let list = currentFilter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === currentFilter);
    list = sortedProducts(list);
    grid.innerHTML = list.map(cardTemplate).join('') || `<p style="grid-column:1/-1;text-align:center;color:var(--gray-dim)">No products in this category yet.</p>`;
    observeReveal($$('.product-card', grid));
    bindCardActions(grid);
  }

  function renderBestSellers() {
    const grid = $('#bestSellerGrid');
    const list = [...PRODUCTS].sort((a,b) => b.reviews - a.reviews).slice(0,4);
    grid.innerHTML = list.map(cardTemplate).join('');
    observeReveal($$('.product-card', grid));
    bindCardActions(grid);
  }

  function bindCardActions(scope) {
    $$('[data-action="add-cart"]', scope).forEach(btn => btn.addEventListener('click', () => addToCart(Number(btn.dataset.id))));
    $$('[data-action="toggle-wish"]', scope).forEach(btn => btn.addEventListener('click', () => toggleWishlist(Number(btn.dataset.id))));
    $$('[data-action="quickview"]', scope).forEach(btn => btn.addEventListener('click', () => openQuickView(Number(btn.dataset.id))));
    // tap-to-flip on touch devices
    $$('.product-card', scope).forEach(card => {
      card.addEventListener('click', e => {
        if (window.matchMedia('(hover:hover)').matches) return;
        if (e.target.closest('button')) return;
        card.classList.toggle('flipped');
      });
    });
  }

  /* ---------- Filters & Sort ---------- */
  $('#filterPills').addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    $$('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentFilter = pill.dataset.filter;
    renderShopGrid();
  });
  $('#sortSelect').addEventListener('change', e => { currentSort = e.target.value; renderShopGrid(); });
  $$('.cat-card').forEach(cat => cat.addEventListener('click', () => {
    const f = cat.dataset.filter;
    currentFilter = f;
    $$('.pill').forEach(p => p.classList.toggle('active', p.dataset.filter === f));
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    renderShopGrid();
  }));

  /* ---------- Cart Logic ---------- */
  function addToCart(id) {
    const p = byId(id);
    if (!p || p.stock === 0) return;
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty += 1; else cart.push({ id, qty: 1 });
    updateCartUI();
    showToast(`${p.name} added to bag`, 'fa-bag-shopping');
    pulseBadge('#cartBadge');
  }
  function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
  }
  function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id); else updateCartUI();
  }
  function cartCount() { return cart.reduce((s,c) => s + c.qty, 0); }
  function cartSubtotal() { return cart.reduce((s,c) => s + byId(c.id).price * c.qty, 0); }

  function updateCartUI() {
    $('#cartBadge').textContent = cartCount();
    const body = $('#cartBody');
    if (!cart.length) {
      body.innerHTML = `<div class="empty-state"><i class="fa-solid fa-bag-shopping"></i><p>Your bag is empty.</p></div>`;
    } else {
      body.innerHTML = cart.map(c => {
        const p = byId(c.id);
        return `
        <div class="cart-item" data-id="${p.id}">
          <div class="item-img">${BOTTLE_SVG}</div>
          <div class="item-detail">
            <h4>${p.name}</h4>
            <p>${p.brand} • ${p.size}</p>
            <span class="item-price">${money(p.price * c.qty)}</span>
            <div class="qty-control">
              <button data-act="dec" data-id="${p.id}">−</button>
              <span>${c.qty}</span>
              <button data-act="inc" data-id="${p.id}">+</button>
            </div>
          </div>
          <button class="item-remove" data-id="${p.id}"><i class="fa-solid fa-trash"></i></button>
        </div>`;
      }).join('');
      $$('.qty-control [data-act="inc"]', body).forEach(b => b.addEventListener('click', () => changeQty(Number(b.dataset.id), 1)));
      $$('.qty-control [data-act="dec"]', body).forEach(b => b.addEventListener('click', () => changeQty(Number(b.dataset.id), -1)));
      $$('.item-remove', body).forEach(b => b.addEventListener('click', () => removeFromCart(Number(b.dataset.id))));
    }
    const sub = cartSubtotal();
    const shipping = sub === 0 ? 0 : (sub > 150 ? 0 : 12);
    const discount = couponApplied ? sub * 0.1 : 0;
    const tax = (sub - discount) * 0.05;
    const total = sub - discount + shipping + tax;
    $('#cartSubtotal').textContent = money(sub);
    $('#cartShipping').textContent = shipping === 0 ? 'Free' : money(shipping);
    $('#cartTax').textContent = money(tax);
    $('#cartTotal').textContent = money(total);
  }

  $('#applyCoupon').addEventListener('click', () => {
    const code = $('#couponInput').value.trim().toUpperCase();
    if (code === 'AURO10') {
      couponApplied = true;
      showToast('Coupon applied — 10% off', 'fa-tag');
    } else {
      couponApplied = false;
      showToast('Invalid coupon code', 'fa-triangle-exclamation');
    }
    updateCartUI();
  });

  /* ---------- Wishlist Logic ---------- */
  function toggleWishlist(id) {
    const p = byId(id);
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(w => w !== id);
      showToast(`${p.name} removed from wishlist`, 'fa-heart-crack');
    } else {
      wishlist.push(id);
      showToast(`${p.name} added to wishlist`, 'fa-heart');
    }
    $('#wishBadge').textContent = wishlist.length;
    pulseBadge('#wishBadge');
    // refresh heart icons everywhere
    $$('.wish-btn').forEach(btn => {
      const active = wishlist.includes(Number(btn.dataset.id));
      btn.classList.toggle('active', active);
      btn.innerHTML = `<i class="fa-${active?'solid':'regular'} fa-heart"></i>`;
    });
    updateWishlistUI();
  }
  function updateWishlistUI() {
    const body = $('#wishBody');
    if (!wishlist.length) {
      body.innerHTML = `<div class="empty-state"><i class="fa-solid fa-heart"></i><p>Your wishlist is empty.</p></div>`;
      return;
    }
    body.innerHTML = wishlist.map(id => {
      const p = byId(id);
      return `
      <div class="wish-item" data-id="${p.id}">
        <div class="item-img">${BOTTLE_SVG}</div>
        <div class="item-detail">
          <h4>${p.name}</h4>
          <p>${p.brand} • ${money(p.price)}</p>
          <a href="#" class="move-cart" data-id="${p.id}">Move to Bag</a>
        </div>
        <button class="item-remove" data-id="${p.id}"><i class="fa-solid fa-xmark"></i></button>
      </div>`;
    }).join('');
    $$('.move-cart', body).forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      addToCart(Number(a.dataset.id));
    }));
    $$('.item-remove', body).forEach(b => b.addEventListener('click', () => toggleWishlist(Number(b.dataset.id))));
  }

  function pulseBadge(sel) {
    const el = $(sel);
    el.style.transform = 'scale(1.4)';
    setTimeout(() => el.style.transform = 'scale(1)', 220);
  }

  /* ---------- Drawers ---------- */
  const drawerOverlay = $('#drawerOverlay');
  const cartDrawer = $('#cartDrawer'), wishDrawer = $('#wishDrawer');
  function openDrawer(drawer) { drawer.classList.add('open'); drawerOverlay.classList.add('open'); }
  function closeDrawers() {
    cartDrawer.classList.remove('open'); wishDrawer.classList.remove('open'); drawerOverlay.classList.remove('open');
  }
  $('#cartTrigger').addEventListener('click', () => openDrawer(cartDrawer));
  $('#wishlistTrigger').addEventListener('click', () => openDrawer(wishDrawer));
  $('#closeCart').addEventListener('click', closeDrawers);
  $('#closeWish').addEventListener('click', closeDrawers);
  $('#continueShopping').addEventListener('click', closeDrawers);
  drawerOverlay.addEventListener('click', closeDrawers);
  $('#checkoutBtn').addEventListener('click', e => {
    e.preventDefault();
    if (!cart.length) { showToast('Your bag is empty', 'fa-triangle-exclamation'); return; }
    closeDrawers();
    showToast('This is a front-end demo — checkout is not yet connected', 'fa-circle-info');
  });

  /* ---------- Quick View Modal ---------- */
  const modalOverlay = $('#modalOverlay');
  function openQuickView(id) {
    const p = byId(id);
    const wished = wishlist.includes(id);
    $('#qvContent').innerHTML = `
      <div class="qv-img">${BOTTLE_SVG}</div>
      <div class="qv-info">
        <p class="card-brand">${p.brand}</p>
        <h2>${p.name}</h2>
        <p class="card-rating">${starsHTML(p.rating)} <span>(${p.reviews} reviews)</span></p>
        <div class="card-price"><span class="price-now">${money(p.price)}</span>${p.oldPrice?`<span class="price-old">${money(p.oldPrice)}</span>`:''}</div>
        <p>${p.desc}</p>
        <h4 style="color:var(--gold);font-size:.7rem;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px;">Notes</h4>
        <div class="notes-row">${[...p.notes.top,...p.notes.middle,...p.notes.base].map(n=>`<span>${n}</span>`).join('')}</div>
        ${stockHTML(p)}
        <div class="card-actions">
          <button data-action="add-cart" data-id="${p.id}" ${p.stock===0?'disabled':''}><i class="fa-solid fa-bag-shopping"></i> Add to Bag</button>
          <button class="wish-btn ${wished?'active':''}" data-action="toggle-wish" data-id="${p.id}"><i class="fa-${wished?'solid':'regular'} fa-heart"></i></button>
        </div>
      </div>`;
    bindCardActions($('#qvContent'));
    modalOverlay.classList.add('open');
  }
  $('#closeQuickView').addEventListener('click', () => modalOverlay.classList.remove('open'));
  modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) modalOverlay.classList.remove('open'); });

  /* ---------- Auth Modal ---------- */
  const authOverlay = $('#authOverlay');
  $('#loginTrigger').addEventListener('click', e => { e.preventDefault(); openAuth('login'); });
  $('#registerTrigger').addEventListener('click', e => { e.preventDefault(); openAuth('register'); });
  $('#userTrigger').addEventListener('click', () => openAuth('login'));
  function openAuth(tab) {
    authOverlay.classList.add('open');
    switchAuthTab(tab);
  }
  $('#closeAuth').addEventListener('click', () => authOverlay.classList.remove('open'));
  authOverlay.addEventListener('click', e => { if (e.target === authOverlay) authOverlay.classList.remove('open'); });
  function switchAuthTab(tab) {
    $$('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    $('#loginForm').classList.toggle('hidden', tab !== 'login');
    $('#registerForm').classList.toggle('hidden', tab !== 'register');
  }
  $$('.auth-tab').forEach(t => t.addEventListener('click', () => switchAuthTab(t.dataset.tab)));
  $('#loginForm').addEventListener('submit', e => { e.preventDefault(); authOverlay.classList.remove('open'); showToast('Welcome back to AURO', 'fa-user'); });
  $('#registerForm').addEventListener('submit', e => { e.preventDefault(); authOverlay.classList.remove('open'); showToast('Account created — welcome to AURO', 'fa-user-check'); });
  $('#forgotTrigger').addEventListener('click', e => { e.preventDefault(); showToast('Password reset link sent (demo)', 'fa-key'); });

  /* ---------- Forms (contact / newsletter / popup) ---------- */
  $('#contactForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); showToast('Message sent — we\'ll reply within 24 hours', 'fa-paper-plane'); });
  $('#newsletterForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); showToast('Subscribed! Welcome to the Inner Circle', 'fa-envelope-circle-check'); });
  $('#popupForm').addEventListener('submit', e => { e.preventDefault(); showToast('10% code sent to your inbox: AURO10', 'fa-gift'); $('#popupOverlay').classList.remove('open'); });

  /* ---------- Newsletter Popup (once, after delay) ---------- */
  const popupOverlay = $('#popupOverlay');
  setTimeout(() => { if (!sessionShown) { popupOverlay.classList.add('open'); sessionShown = true; } }, 12000);
  let sessionShown = false;
  $('#closePopup').addEventListener('click', () => popupOverlay.classList.remove('open'));
  popupOverlay.addEventListener('click', e => { if (e.target === popupOverlay) popupOverlay.classList.remove('open'); });

  /* ---------- Reviews Slider ---------- */
  const reviewCards = $$('.review-card');
  let reviewIndex = 0;
  function showReview(i) {
    reviewCards.forEach((c, idx) => c.classList.toggle('active', idx === i));
  }
  showReview(0);
  $('#revNext').addEventListener('click', () => { reviewIndex = (reviewIndex + 1) % reviewCards.length; showReview(reviewIndex); });
  $('#revPrev').addEventListener('click', () => { reviewIndex = (reviewIndex - 1 + reviewCards.length) % reviewCards.length; showReview(reviewIndex); });
  let reviewAuto = setInterval(() => { reviewIndex = (reviewIndex + 1) % reviewCards.length; showReview(reviewIndex); }, 6000);

  /* ---------- Countdown Timer (Flash Sale) ---------- */
  const saleEnd = new Date().getTime() + (2*24*60*60*1000 + 14*60*60*1000); // ~2 days 14 hrs from load
  function tickCountdown() {
    const now = new Date().getTime();
    let diff = saleEnd - now;
    if (diff < 0) diff = 0;
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    $('#cd-d').textContent = String(d).padStart(2,'0');
    $('#cd-h').textContent = String(h).padStart(2,'0');
    $('#cd-m').textContent = String(m).padStart(2,'0');
    $('#cd-s').textContent = String(s).padStart(2,'0');
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ---------- Scroll Reveal ---------- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  function observeReveal(list) { list.forEach(el => revealObserver.observe(el)); }
  observeReveal($$('[data-reveal]'));

  /* ---------- Back To Top ---------- */
  const backTop = $('#backTop');
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 600);
    // active nav link highlight
    const scrollPos = window.scrollY + 140;
    $$('section[id]').forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        $$('.nav-link[href^="#"]').forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + sec.id));
      }
    });
  });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Particles ---------- */
  const particleWrap = $('#particles');
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.opacity = (0.2 + Math.random() * 0.4).toFixed(2);
    particleWrap.appendChild(p);
  }

  /* ---------- Footer year ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Init ---------- */
  renderShopGrid();
  renderBestSellers();
  updateCartUI();
  updateWishlistUI();

})();
