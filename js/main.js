/* ============================================================
   MMTECH — Main JavaScript
   ============================================================ */

// ---- NAV SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ---- CANVAS GRID ----
const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  drawGrid();
}

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const spacing = 50;
  const cols = Math.ceil(canvas.width / spacing);
  const rows = Math.ceil(canvas.height / spacing);

  ctx.strokeStyle = 'rgba(0, 200, 255, 0.12)';
  ctx.lineWidth = 0.5;

  // Vertical lines
  for (let i = 0; i <= cols; i++) {
    ctx.beginPath();
    ctx.moveTo(i * spacing, 0);
    ctx.lineTo(i * spacing, canvas.height);
    ctx.stroke();
  }
  // Horizontal lines
  for (let j = 0; j <= rows; j++) {
    ctx.beginPath();
    ctx.moveTo(0, j * spacing);
    ctx.lineTo(canvas.width, j * spacing);
    ctx.stroke();
  }

  // Dots at intersections
  ctx.fillStyle = 'rgba(0, 200, 255, 0.25)';
  for (let i = 0; i <= cols; i++) {
    for (let j = 0; j <= rows; j++) {
      ctx.beginPath();
      ctx.arc(i * spacing, j * spacing, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Gradient overlay — bottom fade
  const grad = ctx.createLinearGradient(0, canvas.height * 0.3, 0, canvas.height);
  grad.addColorStop(0, 'rgba(6,8,16,0)');
  grad.addColorStop(1, 'rgba(6,8,16,1)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Left fade
  const lGrad = ctx.createLinearGradient(0, 0, canvas.width * 0.5, 0);
  lGrad.addColorStop(0, 'rgba(6,8,16,0)');
  lGrad.addColorStop(1, 'rgba(6,8,16,0)');
  ctx.fillStyle = lGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ---- ANIMATED GRID PULSE ----
let animFrame;
let pulseNodes = [];

function initPulse() {
  const spacing = 50;
  const cols = Math.ceil(canvas.width / spacing);
  const rows = Math.ceil(canvas.height / spacing);
  pulseNodes = [];
  for (let i = 0; i < 8; i++) {
    pulseNodes.push({
      x: Math.floor(Math.random() * cols) * spacing,
      y: Math.floor(Math.random() * rows) * spacing,
      alpha: Math.random(),
      speed: 0.008 + Math.random() * 0.012
    });
  }
}

function animatePulse() {
  drawGrid();
  pulseNodes.forEach(node => {
    node.alpha += node.speed;
    if (node.alpha > 1) {
      node.alpha = 0;
      const spacing = 50;
      const cols = Math.ceil(canvas.width / spacing);
      const rows = Math.ceil(canvas.height / spacing);
      node.x = Math.floor(Math.random() * cols) * spacing;
      node.y = Math.floor(Math.random() * (rows * 0.6)) * spacing;
    }
    ctx.beginPath();
    ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 200, 255, ${node.alpha * 0.8})`;
    ctx.shadowColor = 'rgba(0,200,255,0.8)';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
  });
  animFrame = requestAnimationFrame(animatePulse);
}

initPulse();
animatePulse();

// ---- COUNTER ANIMATION ----
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * ease);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll(
  '.service-card, .project-item, .team-card, .about-block'
);

function addRevealClasses() {
  revealEls.forEach(el => el.classList.add('reveal'));
}
addRevealClasses();

let countersStarted = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// Counter observer
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const counterObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersStarted) {
      countersStarted = true;
      document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.target === '99' ? '%' : '+';
        animateCounter(el, target, suffix);
      });
    }
  }, { threshold: 0.5 });
  counterObserver.observe(heroStats);
}

// ---- FORM SUBMIT ----
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.7';
    setTimeout(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = 'var(--accent2)';
      btn.style.color = '#060810';
      btn.style.opacity = '1';
      form.reset();
      setTimeout(() => {
        btn.textContent = 'Send Message →';
        btn.style.background = '';
        btn.style.color = '';
      }, 3000);
    }, 1200);
  });
}

// ---- SMOOTH ACTIVE NAV ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--accent)' : '';
  });
});
