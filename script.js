// ============================================
// AÑO EN FOOTER
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// TYPEWRITER DEL HERO
// ============================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const typedCmdEl = document.getElementById('typedCmd');
const outputEl = document.getElementById('terminalOutput');
const cursorEl = document.getElementById('typeCursor');

const command = '"Bienvenido a mi portafolio"';
const outputHTML = `
<h1 class="out-name">Dylan Joniel Cabrera Arias</h1><span class="out-accent">Desarrollador Web Junior</span>
Desarrollo soluciones web modernas —
Interfaces funcionales, código limpio y buenas prácticas.
Disponible para oportunidades junior y proyectos freelance.`;

function typeText(el, text, speed, callback){
  if(prefersReducedMotion){
    el.textContent = text;
    if(callback) callback();
    return;
  }
  let i = 0;
  (function step(){
    if(i <= text.length){
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(step, speed);
    } else if(callback){
      callback();
    }
  })();
}

function revealOutput(){
  outputEl.innerHTML = outputHTML;
  if(cursorEl) cursorEl.style.display = 'none';
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    typeText(typedCmdEl, command, 55, () => {
      setTimeout(revealOutput, 250);
    });
  }, 400);
});

// ============================================
// NAV: resaltar tab activo al hacer scroll
// ============================================
const sections = document.querySelectorAll('main section[id]');
const tabs = document.querySelectorAll('.tab');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const id = entry.target.id;
      tabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.target === id);
      });
    }
  });
}, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

sections.forEach(section => navObserver.observe(section));

// ============================================
// MENÚ MÓVIL
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navTabs = document.getElementById('navTabs');

menuToggle.addEventListener('click', () => {
  const isOpen = navTabs.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen);
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    navTabs.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Cerrar el menú móvil si se toca afuera
document.addEventListener('click', (e) => {
  const clickedInsideMenu = navTabs.contains(e.target) || menuToggle.contains(e.target);
  if(!clickedInsideMenu && navTabs.classList.contains('open')){
    navTabs.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

// ============================================
// SCROLL REVEAL de bloques con clase .reveal
// ============================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ============================================
// TICKER
// ============================================
const track = document.getElementById('tickerTrack');   
const clone = track.firstElementChild.cloneNode(true);  
clone.setAttribute('aria-hidden', 'true');              
track.appendChild(clone);                               