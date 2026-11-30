(() => {const data=window.BB_MENU;if(!data)return;const items=document.getElementById('menu-items'),
title=document.getElementById('menu-category-title'),locText=document.getElementById('menu-location-caption'),
notes=document.getElementById('menu-notes'),tabs=[...document.querySelectorAll('[data-category]')];
let category='coffee';
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){const key=document.querySelector('input[name="menu-location"]:checked').value,location=data.locations[key];
title.textContent=data.categoryLabels[category];
locText.textContent=location.name;items.innerHTML=location.categories[category].map(([name,price,description])=>
    `<article class="menu-item"><div class="menu-item-top"><h4>${escapeHTML(name)}</h4><span class="menu-price">$${escapeHTML(price)}
    </span></div>${description?`<p>${escapeHTML(description)}</p>`:''}</article>`).join('');
notes.innerHTML=location.notes.map(n=>`<span>${escapeHTML(n)}</span>`).join('');tabs.forEach(t=>{const active=t.dataset.category===category;
t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
}tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>{category=tab.dataset.category;render()});
tab.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const next=tabs[(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];next.focus();next.click();}})});
document.querySelectorAll('input[name="menu-location"]').forEach(r=>r.addEventListener('change',render));render();})();