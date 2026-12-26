if (!document.querySelector('link[rel~="icon"]')) {
  const icon = document.createElement('link');
  icon.rel = 'icon';
  icon.type = 'image/svg+xml';
  icon.href = 'favicon.svg';
  document.head.appendChild(icon);
}

const products=[
{id:'crown',name:'Crown Crust Pizza',cat:'Pizza',price:2050,img:'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85',desc:'A signature cheesy pizza experience with a rich blend of chicken, vegetables and special sauce.'},
{id:'malai',name:'Malai Tikka Pizza',cat:'Pizza',price:1890,img:'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=85',desc:'Creamy malai-inspired chicken, cheese and a flavourful sauce on a freshly baked base.'},
{id:'bazinga',name:'Bazinga Burger',cat:'Burgers',price:540,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',desc:'Crispy chicken, signature sauce and fresh lettuce in a soft bun.'},
{id:'pasta',name:'Creamy Pasta',cat:'Pasta',price:790,img:'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85',desc:'Comforting creamy pasta finished with a generous cheesy touch.'},
{id:'wings',name:'Chicken Wings',cat:'Starters',price:650,img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=85',desc:'Crispy, flavour-packed wings made for sharing.'},
{id:'fries',name:'Loaded Fries',cat:'Sides',price:490,img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85',desc:'Golden fries with a delicious savoury topping.'}
];
function getCart(){try{return JSON.parse(localStorage.getItem('cheeziousCart')||'[]')}catch(e){return[]}}
function saveCart(c){localStorage.setItem('cheeziousCart',JSON.stringify(c));updateCartCount()}
function updateCartCount(){let n=getCart().reduce((a,b)=>a+b.qty,0);document.querySelectorAll('[data-cart-count]').forEach(x=>x.textContent=n)}
function addToCart(id){let p=products.find(x=>x.id===id);if(!p)return;let c=getCart(),item=c.find(x=>x.id===id);if(item)item.qty++;else c.push({...p,qty:1});saveCart(c);toast(p.name+' added to cart')}
function toast(t){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';el.style.cssText='position:fixed;bottom:25px;left:50%;transform:translateX(-50%);background:#176b3a;color:white;padding:13px 20px;border-radius:99px;z-index:99;font-weight:800;font-size:13px;box-shadow:0 8px 25px #0002';document.body.appendChild(el)}el.textContent=t;el.style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.style.display='none',2200)}
function productCard(p){return `<article class="food-card"><img src="${p.img}" alt="${p.name}"><div class="food-body"><span class="tag">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="food-meta"><span class="price">Rs. ${p.price.toLocaleString('en-PK')} <small style="font-size:10px;color:#889">+ tax*</small></span><button class="mini-btn" aria-label="Add ${p.name}" onclick="addToCart('${p.id}')">+</button></div></div></article>`}
document.addEventListener('DOMContentLoaded',()=>{
 updateCartCount();
 const toggle=document.querySelector('.menu-toggle');if(toggle)toggle.onclick=()=>document.querySelector('.navlinks').classList.toggle('show');
 document.querySelectorAll('[data-products]').forEach(el=>{let cats=['All','Pizza','Burgers','Pasta','Starters','Sides'];el.innerHTML= `<div class="filterbar">${cats.map((c,i)=>`<button class="filter ${i===0?'active':''}" data-cat="${c}">${c}</button>`).join('')}<input class="search" id="productSearch" placeholder="Search menu..."></div><div class="cards" id="productGrid">${products.map(productCard).join('')}</div>`;
 let active='All';function render(){let q=(el.querySelector('#productSearch').value||'').toLowerCase();let list=products.filter(p=>(active==='All'||p.cat===active)&&p.name.toLowerCase().includes(q));el.querySelector('#productGrid').innerHTML=list.map(productCard).join('')||'<p>No menu items match your search.</p>'}
 el.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{active=b.dataset.cat;el.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('active',x===b));render()});el.querySelector('#productSearch').oninput=render;
 });
 document.querySelectorAll('[data-featured]').forEach(el=>el.innerHTML=products.slice(0,3).map(productCard).join(''));
 document.querySelectorAll('.faq-q').forEach(q=>q.onclick=()=>q.parentElement.classList.toggle('open'));
 const cartArea=document.querySelector('[data-cart-page]');if(cartArea)renderCart(cartArea);
 const checkout=document.querySelector('[data-checkout]');if(checkout)checkout.onsubmit=e=>{e.preventDefault();if(!getCart().length){toast('Your cart is empty');return}localStorage.removeItem('cheeziousCart');updateCartCount();checkout.innerHTML='<div class="empty"><div class="emoji">🎉</div><h3>Demo order received!</h3><p>This is a front-end concept only. No real order was sent to Cheezious.</p><a class="btn green" href="index.html">Back to home</a></div>'};
 document.querySelectorAll('[data-demo-form]').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.innerHTML='<div class="notice">Thanks! This demo form is working locally; it is not connected to Cheezious servers.</div>'});
});
function renderCart(el){let c=getCart();if(!c.length){el.innerHTML='<div class="empty"><div class="emoji">🛒</div><h3>Your basket is waiting</h3><p>Add something delicious from the menu.</p><a class="btn green" href="menu.html">Explore menu</a></div>';return}
 let subtotal=c.reduce((s,p)=>s+p.price*p.qty,0);el.innerHTML=`<div class="cart-layout"><div class="form-panel">${c.map(p=>`<div class="cart-row"><img src="${p.img}"><div><h4>${p.name}</h4><p>Rs. ${p.price.toLocaleString('en-PK')} each</p></div><div class="qty"><button onclick="changeQty('${p.id}',-1)">−</button><span>${p.qty}</span><button onclick="changeQty('${p.id}',1)">+</button></div></div>`).join('')}</div><aside class="summary"><h3>Order summary</h3><div class="sum-line"><span>Subtotal</span><b>Rs. ${subtotal.toLocaleString('en-PK')}</b></div><div class="sum-line"><span>Delivery</span><span>Calculated later</span></div><div class="sum-line total"><span>Subtotal*</span><span>Rs. ${subtotal.toLocaleString('en-PK')}</span></div><p class="notice">*Demo prices only. Taxes and delivery are not calculated.</p><a class="btn green" style="width:100%" href="checkout.html">Continue to checkout →</a></aside></div>`}
function changeQty(id,d){let c=getCart(),p=c.find(x=>x.id===id);if(p)p.qty+=d;c=c.filter(x=>x.qty>0);saveCart(c);let el=document.querySelector('[data-cart-page]');if(el)renderCart(el)}
