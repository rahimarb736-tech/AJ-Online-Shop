const products = [
 {id:1,name:"AJ Everyday Tote",type:"Fashion",category:"fashion",price:68000,emoji:"👜",tone:"#e7eddf",badge:"BEST SELLER",rating:"4.9"},
 {id:2,name:"Studio Wireless Headset",type:"Electronics",category:"tech",price:145000,emoji:"🎧",tone:"#e7e8ed",badge:"NEW",rating:"4.8"},
 {id:3,name:"Minimal Ceramic Set",type:"Home & Living",category:"living",price:52000,emoji:"🏺",tone:"#eee5dc",badge:"AJ SELECT",rating:"4.9"},
 {id:4,name:"Glow Skin Essentials",type:"Beauty",category:"beauty",price:39000,emoji:"🧴",tone:"#f0e5e3",badge:"POPULAR",rating:"4.7"},
 {id:5,name:"Classic Street Sneakers",type:"Fashion",category:"fashion",price:98000,emoji:"👟",tone:"#e7e9e4",badge:"TRENDING",rating:"4.8"},
 {id:6,name:"Smart Watch Pro",type:"Electronics",category:"tech",price:185000,emoji:"⌚",tone:"#e4e8ed",badge:"NEW",rating:"4.9"},
 {id:7,name:"Soft Touch Lamp",type:"Home & Living",category:"living",price:76000,emoji:"💡",tone:"#eee9dc",badge:"AJ SELECT",rating:"4.8"},
 {id:8,name:"Daily Beauty Kit",type:"Beauty",category:"beauty",price:47000,emoji:"✨",tone:"#f1e6eb",badge:"LIMITED",rating:"4.7"}
];
const money = n => new Intl.NumberFormat("en-US").format(n) + " Ks";
let cart = [];
let wishlist = new Set();
let activeCategory = "all";
let maxPrice = 500000;
let searchTerm = "";
const grid = document.getElementById("productGrid");
const toast = document.getElementById("toast");

function showToast(message){
 toast.textContent = message; toast.classList.add("show");
 clearTimeout(showToast.timer); showToast.timer = setTimeout(()=>toast.classList.remove("show"),2100);
}
function renderProducts(){
 let list = products.filter(p => (activeCategory==="all" || p.category===activeCategory) && p.price<=maxPrice && (p.name.toLowerCase().includes(searchTerm) || p.type.toLowerCase().includes(searchTerm)));
 const sort = document.getElementById("sortSelect").value;
 if(sort==="low") list.sort((a,b)=>a.price-b.price);
 if(sort==="high") list.sort((a,b)=>b.price-a.price);
 document.getElementById("resultCount").textContent = `ပစ္စည်း ${list.length} မျိုး`;
 if(!list.length){grid.innerHTML='<div class="no-results">ရှာဖွေမှုနဲ့ ကိုက်ညီတဲ့ပစ္စည်း မတွေ့ပါ။</div>';return;}
 grid.innerHTML = list.map(p=>`
  <article class="product-card">
   <div class="product-visual" style="--tone:${p.tone}">
    <span class="product-badge">${p.badge}</span>
    <button class="wish-btn ${wishlist.has(p.id)?"liked":""}" data-wish="${p.id}" aria-label="Add to wishlist">${wishlist.has(p.id)?"♥":"♡"}</button>
    <div class="product-emoji">${p.emoji}</div>
    <button class="quick-add" data-add="${p.id}">＋ BAG ထဲထည့်ရန်</button>
   </div>
   <div class="product-info"><div class="product-type">${p.type}</div><div class="product-name">${p.name}</div>
    <div class="product-bottom"><span class="product-price">${money(p.price)}</span><span class="product-rating">★ ${p.rating}</span></div>
   </div>
  </article>`).join("");
}
function updateCounts(){
 document.getElementById("cartCount").textContent=cart.reduce((s,p)=>s+p.qty,0);
 document.getElementById("wishCount").textContent=wishlist.size;
 document.getElementById("drawerCount").textContent=`(${cart.reduce((s,p)=>s+p.qty,0)})`;
}
function renderCart(){
 const wrap=document.getElementById("cartItems");
 if(!cart.length) wrap.innerHTML='<div class="empty-cart">သင့် Shopping Bag ထဲမှာ ပစ္စည်းမရှိသေးပါ။</div>';
 else wrap.innerHTML=cart.map(item=>`<div class="cart-row"><div class="cart-thumb">${item.emoji}</div><div><strong>${item.name}</strong><small>${money(item.price)} × ${item.qty}</small></div><button data-remove="${item.id}" aria-label="Remove item">×</button></div>`).join("");
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price*p.qty,0));
 updateCounts();
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("open");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("open");}
grid.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]"); const wish=e.target.closest("[data-wish]");
 if(add){const p=products.find(x=>x.id===Number(add.dataset.add));const found=cart.find(x=>x.id===p.id);if(found)found.qty++;else cart.push({...p,qty:1});renderCart();showToast(`${p.name} ကို Bag ထဲထည့်ပြီးပါပြီ`);}
 if(wish){const id=Number(wish.dataset.wish);wishlist.has(id)?wishlist.delete(id):wishlist.add(id);renderProducts();updateCounts();}
});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(p=>p.id!==Number(b.dataset.remove));renderCart();});
document.querySelectorAll("[data-category]").forEach(el=>el.addEventListener("click",e=>{
 e.preventDefault();activeCategory=el.dataset.category;
 document.querySelectorAll("[data-category]").forEach(x=>x.classList.toggle("active",x.dataset.category===activeCategory));
 document.querySelectorAll(".cat-link").forEach(x=>x.classList.toggle("selected",x.dataset.category===activeCategory));
 renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"});
}));
document.getElementById("priceRange").addEventListener("input",e=>{maxPrice=Number(e.target.value);document.getElementById("priceValue").textContent=money(maxPrice);renderProducts();});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("searchToggle").addEventListener("click",()=>{const panel=document.getElementById("searchPanel");panel.classList.toggle("open");if(panel.classList.contains("open"))document.getElementById("searchInput").focus();});
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderProducts();});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("wishlistJump").addEventListener("click",()=>showToast(`သင်နှစ်သက်ထားသော ပစ္စည်း ${wishlist.size} မျိုး ရှိပါတယ်`));
document.getElementById("checkoutBtn").addEventListener("click",()=>showToast("Demo သာဖြစ်ပါတယ် — Payment စနစ် မချိတ်ဆက်ရသေးပါ။"));
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="ကျေးဇူးတင်ပါတယ်။ (Demo)";e.target.reset();});
renderProducts();renderCart();
