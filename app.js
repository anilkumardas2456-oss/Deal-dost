const products = [
  {name:"Everyday wireless earbuds",category:"Electronics",emoji:"🎧",price:"₹799",old:"₹1,499",desc:"A demo listing for a popular everyday audio pick.",url:"https://example.com/affiliate-link"},
  {name:"Smart fitness watch",category:"Electronics",emoji:"⌚",price:"₹1,299",old:"₹2,499",desc:"A demo listing. Replace with a verified product offer.",url:"https://example.com/affiliate-link"},
  {name:"Casual everyday sneakers",category:"Fashion",emoji:"👟",price:"₹999",old:"₹1,799",desc:"Comfort-focused style for daily wear.",url:"https://example.com/affiliate-link"},
  {name:"Minimal desk lamp",category:"Home",emoji:"💡",price:"₹549",old:"₹899",desc:"A simple home and study-space pick.",url:"https://example.com/affiliate-link"},
  {name:"Compact power bank",category:"Accessories",emoji:"🔋",price:"₹899",old:"₹1,499",desc:"A handy accessory for travel and daily use.",url:"https://example.com/affiliate-link"},
  {name:"Everyday backpack",category:"Fashion",emoji:"🎒",price:"₹699",old:"₹1,199",desc:"A demo deal card with editable details.",url:"https://example.com/affiliate-link"}
];
let activeCategory = "All";
const grid = document.querySelector("#productGrid");
const search = document.querySelector("#searchInput");
const empty = document.querySelector("#emptyState");

function render(){
  const q = search.value.trim().toLowerCase();
  const shown = products.filter(p => (activeCategory==="All" || p.category===activeCategory) &&
    (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
  grid.innerHTML = shown.map(p => `<article class="product">
    <div class="product-art" aria-hidden="true">${p.emoji}</div>
    <div class="product-info"><span class="pill">${p.category}</span><h3>${p.name}</h3>
    <p class="description">${p.desc}</p><div class="price-row"><span class="price">${p.price}</span><span class="old-price">${p.old}</span></div>
    <a class="deal-link" href="${p.url}" target="_blank" rel="noopener sponsored">View deal ↗</a></div></article>`).join("");
  empty.hidden = shown.length !== 0;
}
document.querySelectorAll(".category").forEach(btn => btn.addEventListener("click",()=>{
  activeCategory = btn.dataset.category;
  document.querySelectorAll(".category").forEach(b=>b.classList.toggle("active",b===btn));
  render();
}));
search.addEventListener("input",render);
document.querySelector("#year").textContent = new Date().getFullYear();
render();

let installPrompt;
const installBtn = document.querySelector("#installBtn");
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); installPrompt=e; installBtn.hidden=false;
});
installBtn.addEventListener("click", async()=>{
  if(!installPrompt) return;
  installPrompt.prompt(); await installPrompt.userChoice; installPrompt=null; installBtn.hidden=true;
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
