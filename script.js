const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
const themeToggle=document.querySelector('.theme-toggle');
const root=document.documentElement;
const savedTheme=(()=>{try{return localStorage.getItem('bb-theme')}catch{return null}})();
const prefersDark=window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
function setTheme(theme){root.dataset.theme=theme;themeToggle.textContent=theme==='dark'?'☀':'☾';themeToggle.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');themeToggle.setAttribute('aria-pressed',String(theme==='dark'));document.querySelector('meta[name="theme-color"]').setAttribute('content',theme==='dark'?'#1b251f':'#f4f0e7');}
setTheme(savedTheme==='light'||savedTheme==='dark'?savedTheme:(prefersDark?'dark':'light'));
themeToggle.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';setTheme(next);try{localStorage.setItem('bb-theme',next)}catch{}});

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();}});
