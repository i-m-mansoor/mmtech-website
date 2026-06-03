/* ============================================================
   MM TECH SOLUTIONS — Main JavaScript
   ============================================================ */

// ---- NAV SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ---- CANVAS GRID ----
const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; drawGrid(); }

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const spacing = 50;
  ctx.strokeStyle = 'rgba(0, 200, 255, 0.10)'; ctx.lineWidth = 0.5;
  for (let i = 0; i <= Math.ceil(canvas.width / spacing); i++) { ctx.beginPath(); ctx.moveTo(i*spacing,0); ctx.lineTo(i*spacing,canvas.height); ctx.stroke(); }
  for (let j = 0; j <= Math.ceil(canvas.height / spacing); j++) { ctx.beginPath(); ctx.moveTo(0,j*spacing); ctx.lineTo(canvas.width,j*spacing); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0, 200, 255, 0.2)';
  for (let i = 0; i <= Math.ceil(canvas.width/spacing); i++) for (let j = 0; j <= Math.ceil(canvas.height/spacing); j++) { ctx.beginPath(); ctx.arc(i*spacing,j*spacing,1,0,Math.PI*2); ctx.fill(); }
  const grad = ctx.createLinearGradient(0, canvas.height*0.3, 0, canvas.height);
  grad.addColorStop(0,'rgba(6,8,16,0)'); grad.addColorStop(1,'rgba(6,8,16,1)');
  ctx.fillStyle = grad; ctx.fillRect(0,0,canvas.width,canvas.height);
}

window.addEventListener('resize', resizeCanvas); resizeCanvas();

// ---- ANIMATED PULSE NODES ----
let pulseNodes = [];
function initPulse() {
  const spacing = 50; const cols = Math.ceil(canvas.width/spacing); const rows = Math.ceil(canvas.height/spacing);
  pulseNodes = Array.from({length:8}, () => ({ x: Math.floor(Math.random()*cols)*spacing, y: Math.floor(Math.random()*rows)*spacing, alpha: Math.random(), speed: 0.008+Math.random()*0.012 }));
}
function animatePulse() {
  drawGrid();
  pulseNodes.forEach(node => {
    node.alpha += node.speed;
    if (node.alpha > 1) { node.alpha = 0; const spacing=50; node.x=Math.floor(Math.random()*Math.ceil(canvas.width/spacing))*spacing; node.y=Math.floor(Math.random()*(Math.ceil(canvas.height/spacing)*0.6))*spacing; }
    ctx.beginPath(); ctx.arc(node.x, node.y, 3, 0, Math.PI*2);
    ctx.fillStyle = `rgba(0,200,255,${node.alpha*0.8})`; ctx.shadowColor='rgba(0,200,255,0.8)'; ctx.shadowBlur=12; ctx.fill(); ctx.shadowBlur=0;
  });
  requestAnimationFrame(animatePulse);
}
initPulse(); animatePulse();

// ---- COUNTER ANIMATION ----
function animateCounter(el, target) {
  const duration = 1800; const start = performance.now();
  function update(now) {
    const p = Math.min((now-start)/duration,1); const ease=1-Math.pow(1-p,3);
    el.textContent = Math.round(target*ease) + (el.dataset.suffix||'+');
    if(p<1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll('.service-card,.vm-card,.founder-card,.industry-item,.why-item,.about-block');
revealEls.forEach(el => el.classList.add('reveal'));
const observer = new IntersectionObserver((entries) => { entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target); } }); }, {threshold:0.1});
revealEls.forEach(el => observer.observe(el));

// Counter observer
let countersStarted = false;
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting && !countersStarted) {
      countersStarted = true;
      document.querySelectorAll('.stat-num').forEach(el => animateCounter(el, parseInt(el.dataset.target)));
    }
  },{threshold:0.5}).observe(heroStats);
}

// ---- FORM ----
const form = document.getElementById('contactForm');
if(form) form.addEventListener('submit', e => {
  e.preventDefault(); const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...'; btn.style.opacity='0.7';
  setTimeout(() => { btn.textContent='✓ Message Sent!'; btn.style.background='var(--accent2)'; btn.style.color='#060810'; btn.style.opacity='1'; form.reset();
    setTimeout(() => { btn.textContent='Send Message →'; btn.style.background=''; btn.style.color=''; },3000);
  },1200);
});

// ---- ACTIVE NAV ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if(window.scrollY >= s.offsetTop-100) current=s.id; });
  navLinks.forEach(a => { a.style.color = a.getAttribute('href')===`#${current}` ? 'var(--accent)' : ''; });
});
