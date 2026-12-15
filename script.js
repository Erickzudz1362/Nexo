const products = [
  {id:1,name:'Samsung Galaxy A55 5G',tier:'esencial',tag:'Uso diario',price:3299,color:'#c9d5f4',screen:'6,6” · 120 Hz',battery:'5.000 mAh',storage:'128 GB',ram:'8 GB',camera:'50 MP',description:'Pantalla Super AMOLED fluida, batería amplia y cámara con estabilización óptica.'},
  {id:2,name:'Motorola Edge 50 Fusion',tier:'esencial',tag:'Ligero',price:3599,color:'#b9d9d2',screen:'6,67” · 144 Hz',battery:'5.000 mAh',storage:'256 GB',ram:'8 GB',camera:'50 MP',description:'Pantalla pOLED curva, carga rápida de 68 W y protección contra agua IP68.'},
  {id:3,name:'Redmi Note 13 Pro 5G',tier:'equilibrado',tag:'Cámara',price:3899,color:'#d6ccf1',screen:'6,67” · 120 Hz',battery:'5.100 mAh',storage:'256 GB',ram:'8 GB',camera:'200 MP',description:'Cámara principal de 200 MP con OIS, pantalla AMOLED y carga rápida de 67 W.'},
  {id:4,name:'Apple iPhone 15',tier:'equilibrado',tag:'Compacto',price:6999,color:'#efc7b8',screen:'6,1” · OLED',battery:'Hasta 20 h de video',storage:'128 GB',ram:'A16 Bionic',camera:'48 MP',description:'Pantalla Super Retina XDR, cámara principal de 48 MP y conexión USB-C.'},
  {id:5,name:'Samsung Galaxy S24 Ultra',tier:'premium',tag:'Potencia',price:10999,color:'#aeb7c5',screen:'6,8” · 120 Hz',battery:'5.000 mAh',storage:'512 GB',ram:'12 GB',camera:'200 MP',description:'Pantalla Dynamic AMOLED 2X, cámara de 200 MP y S Pen integrado.'},
  {id:6,name:'Apple iPhone 15 Pro Max',tier:'premium',tag:'Video',price:11999,color:'#c4b1db',screen:'6,7” · 120 Hz',battery:'Hasta 29 h de video',storage:'256 GB',ram:'A17 Pro',camera:'48 MP',description:'Cuerpo de titanio, chip A17 Pro y teleobjetivo con zoom óptico de cinco aumentos.'}
];
let filter='todos', cart=[];
const $=s=>document.querySelector(s);
const money=n=>`Bs ${n.toLocaleString('es-BO')}`;
function renderProducts(){
  const query=$('#searchInput').value.trim().toLowerCase();
  let list=products.filter(p=>(filter==='todos'||p.tier===filter)&&`${p.name} ${p.description} ${p.camera} ${p.storage}`.toLowerCase().includes(query));
  const sort=$('#sortSelect').value;if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);
  $('#productGrid').innerHTML=list.map(p=>`<article class="product-card"><div class="product-image" style="--device:${p.color}"><span class="badge">${p.tag}</span></div><span class="product-meta">Gama ${p.tier}</span><h3>${p.name}</h3><p>${p.description}</p><div class="spec-list"><span>${p.camera}</span><span>${p.storage}</span><span>${p.ram} RAM</span></div><div class="price-row"><span class="price">${money(p.price)}</span></div><div class="card-actions"><button class="detail-button" data-detail="${p.id}">Ver detalles</button><button class="add-button" data-add="${p.id}">Añadir</button></div></article>`).join('');
  $('#resultCount').textContent=`${list.length} ${list.length===1?'equipo':'equipos'}`;$('#emptyState').hidden=list.length>0;
}
function showDetail(id){const p=products.find(x=>x.id===id);$('#compareTitle').textContent=p.name;$('#compareDescription').textContent=p.description;$('#statScreen').textContent=p.screen;$('#statBattery').textContent=p.battery;$('#statStorage').textContent=p.storage;$('#statPrice').textContent=money(p.price);$('#comparador').scrollIntoView({behavior:'smooth'});}
function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});renderCart();toast('Equipo añadido al carrito');}
function renderCart(){
  $('#cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0);
  $('#cartItems').innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<article class="cart-item"><div><h3>${p.name}</h3><p>${item.qty} × ${money(p.price)}</p></div><button class="remove-item" data-remove="${p.id}">Quitar</button></article>`}).join(''):'<p class="cart-empty">Tu carrito está vacío.</p>';
  $('#cartTotal').textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
}
function toggleCart(open){$('#cartPanel').classList.toggle('open',open);$('#cartPanel').setAttribute('aria-hidden',String(!open));$('#cartButton').setAttribute('aria-expanded',String(open));$('#overlay').hidden=!open;document.body.style.overflow=open?'hidden':'';}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]'),detail=e.target.closest('[data-detail]'),remove=e.target.closest('[data-remove]');if(add)addToCart(+add.dataset.add);if(detail)showDetail(+detail.dataset.detail);if(remove){cart=cart.filter(x=>x.id!==+remove.dataset.remove);renderCart();}});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');filter=btn.dataset.filter;renderProducts();}));
$('#searchInput').addEventListener('input',renderProducts);$('#sortSelect').addEventListener('change',renderProducts);$('#cartButton').addEventListener('click',()=>toggleCart(true));$('#closeCart').addEventListener('click',()=>toggleCart(false));$('#overlay').addEventListener('click',()=>toggleCart(false));
$('#checkoutButton').addEventListener('click',()=>toast(cart.length?'Solicitud lista. Revisá los equipos seleccionados.':'Añadí un equipo antes de continuar'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleCart(false)});renderProducts();renderCart();
