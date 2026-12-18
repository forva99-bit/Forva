const PK='cl_products',CK='cl_contact',TK='cl_theme';
const U=id=>`https://images.unsplash.com/photo-${id}?w=600&q=70&auto=format&fit=crop`;
const SEED=[
['Classic White Tee','Men',1499,'Soft 100% cotton crew-neck tee. Everyday comfort with a clean, relaxed fit.','1521572163474-6864f9cf17ab'],
['Urban Hoodie','Men',3499,'Heavyweight fleece hoodie with a roomy kangaroo pocket. Warm and made for layering.','1503342217505-b0a15ec3261c'],
['Linen Summer Shirt','Men',2799,'Breathable linen shirt, perfect for hot days and relaxed evenings.','1596755094514-f87e34085b2c'],
['Tailored Jacket','Men',6999,'Sharp, structured jacket that lifts any outfit from casual to polished.','1591047139829-d91aecb6caea'],
['Floral Day Dress','Women',4299,'Light flowy dress with a soft floral print. Easy to wear, easy to love.','1515886657613-9f3515b0c78f'],
['Street Style Set','Women',3899,'Comfortable two-piece set with a modern street look.','1445205170230-053b83016050'],
['Everyday Casual Top','Women',1999,'Simple, versatile top that pairs with almost anything in your wardrobe.','1434389677669-e08b4cac3105'],
['Weekend Essentials','Unisex',2599,'Relaxed fit basics designed for lazy weekends and easy outings.','1489987707025-afc232f7ea0f']
].map((x,i)=>({id:'s'+i,name:x[0],cat:x[1],price:x[2],desc:x[3],img:U(x[4])}));
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){alert('Storage full. Use a smaller image.');return false}};
const products=()=>get(PK,null)||(set(PK,SEED),SEED);
const contact=()=>get(CK,{phone:'',whatsapp:''});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FB="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='500'%3E%3Crect fill='%23ffe6d2' width='100%25' height='100%25'/%3E%3C/svg%3E";
function theme(){const t=get(TK,'light');document.documentElement.dataset.theme=t;const b=document.getElementById('tg');if(b)b.textContent=t==='dark'?'☀️':'🌙'}
function initUI(){theme();
document.getElementById('tg')?.addEventListener('click',()=>{set(TK,get(TK,'light')==='dark'?'light':'dark');theme()});
const n=document.getElementById('nav');document.getElementById('bg')?.addEventListener('click',()=>n.classList.toggle('open'));
n?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>n.classList.remove('open')))}
document.addEventListener('DOMContentLoaded',initUI);
