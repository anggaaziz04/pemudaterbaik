/* ════════════════════════════════════════
   KEBIASAAN BAIK – Main Script
════════════════════════════════════════ */

/* ─── Loading Screen ─────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hidden');
    document.body.style.overflow = '';
    initScrollReveal();
    animateStats();
  }, 1800);
});
document.body.style.overflow = 'hidden';

/* ─── Custom Cursor ──────────────────── */
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');
let mouseX = 0, mouseY = 0, outlineX = 0, outlineY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

function animateCursorOutline() {
  outlineX += (mouseX - outlineX) * 0.12;
  outlineY += (mouseY - outlineY) * 0.12;
  cursorOutline.style.left = outlineX + 'px';
  cursorOutline.style.top = outlineY + 'px';
  requestAnimationFrame(animateCursorOutline);
}
animateCursorOutline();

/* ─── Navbar Scroll ──────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── Hamburger Menu ─────────────────── */
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  navbar.classList.toggle('nav-open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navbar.classList.contains('nav-open');
  spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('nav-open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ─── Dark Mode Toggle ───────────────── */
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

/* ─── Hero Particles ─────────────────── */
function createParticles() {
  const container = document.getElementById('hero-particles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 15 + 10}s;
      animation-delay:-${Math.random() * 10}s;
      opacity:${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ─── Parallax Hero Blobs ────────────── */
const heroBlobs = document.querySelectorAll('.blob');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy;
  heroBlobs.forEach((blob, i) => {
    const factor = (i + 1) * 15;
    blob.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

/* ─── Scroll Reveal ──────────────────── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}

/* ─── Stats Counter Animation ────────── */
function animateStats() {
  document.querySelectorAll('.stat-num').forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const start = performance.now();
    const update = (now) => {
      const eased = 1 - Math.pow(1 - Math.min((now - start) / 1800, 1), 3);
      counter.textContent = Math.floor(eased * target).toLocaleString();
      if (eased < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  });
}

/* ─── Tracker Date ───────────────────── */
const now = new Date();
const dayNames = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const monthNames = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
document.getElementById('tracker-date').textContent =
  `${dayNames[now.getDay()]}, ${now.getDate()} ${monthNames[now.getMonth()]} ${now.getFullYear()}`;

/* ─── Habit Tracker ──────────────────── */
const motivationalTexts = [
  { range: [0, 0],    text: "Mulai centang kebiasaanmu hari ini! 💪" },
  { range: [1, 25],   text: "Bagus! Kamu sudah mulai. Teruskan! 🌱" },
  { range: [26, 50],  text: "Setengah jalan! Kamu luar biasa! 🔥" },
  { range: [51, 75],  text: "Hampir sampai! Push harder! ⚡" },
  { range: [76, 99],  text: "Satu lagi dan kamu sempurna! 🚀" },
  { range: [100, 100],text: "SEMPURNA! Kamu juara hari ini! 🏆🎉" },
];

const quotes = [
  { text: "Perjalanan seribu mil dimulai dari satu langkah kecil.", author: "Lao Tzu" },
  { text: "Kedisiplinan adalah jembatan antara tujuan dan pencapaian.", author: "Jim Rohn" },
  { text: "Kamu tidak harus sempurna, cukup lebih baik dari kemarin.", author: "Unknown" },
  { text: "Keberhasilan bukan tentang seberapa keras, tapi seberapa konsisten.", author: "Unknown" },
  { text: "Setiap hari adalah kesempatan baru menjadi versi terbaik dirimu.", author: "Unknown" },
];

let confettiLaunched = false;

function updateTracker() {
  const checkboxes = document.querySelectorAll('.tracker-items input[type="checkbox"]');
  let checked = 0;
  checkboxes.forEach(cb => {
    const item = cb.closest('.tracker-item');
    if (cb.checked) { checked++; item.classList.add('completed'); }
    else { item.classList.remove('completed'); }
  });

  const percent = Math.round((checked / checkboxes.length) * 100);
  document.getElementById('progress-fill').style.width = percent + '%';
  document.getElementById('progress-percent').textContent = percent + '%';
  document.getElementById('total-pts').textContent = (checked * 10) + ' pts';

  for (let mt of motivationalTexts) {
    if (percent >= mt.range[0] && percent <= mt.range[1]) {
      document.getElementById('progress-text').textContent = mt.text;
      break;
    }
  }

  const q = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById('motivational-quote').textContent = '"' + q.text + '"';
  document.querySelector('.quote-author').textContent = '– ' + q.author;

  if (percent === 100 && !confettiLaunched) { confettiLaunched = true; launchConfetti(); }
  if (percent < 100) confettiLaunched = false;
}

document.querySelectorAll('.tracker-items input[type="checkbox"]').forEach(cb => {
  cb.addEventListener('change', updateTracker);
});

document.getElementById('reset-tracker').addEventListener('click', () => {
  document.querySelectorAll('.tracker-items input[type="checkbox"]').forEach(cb => { cb.checked = false; });
  updateTracker();
});

/* ─── Confetti ───────────────────────── */
function launchConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#2563eb','#10b981','#f59e0b','#ec4899','#6366f1','#34d399','#60a5fa','#fff'];
  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const dur = Math.random() * 2 + 2;
      piece.style.cssText = `left:${Math.random()*100}%;width:${Math.random()*10+6}px;height:${Math.random()*10+6}px;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${dur}s;transform:rotate(${Math.random()*360}deg);`;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), dur * 1000 + 200);
    }, i * 30);
  }
}

/* ─── Testimonial Slider ─────────────── */
const slides = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.slider-dots .dot');
let current = 0, autoSlide;

function goToSlide(index) {
  slides[current].classList.remove('active');
  slides[current].classList.add('exit');
  dots[current].classList.remove('active');
  setTimeout(() => slides[current].classList.remove('exit'), 550);
  current = (index + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAuto() { autoSlide = setInterval(() => goToSlide(current + 1), 5000); }
document.getElementById('next-btn').addEventListener('click', () => { clearInterval(autoSlide); goToSlide(current + 1); startAuto(); });
document.getElementById('prev-btn').addEventListener('click', () => { clearInterval(autoSlide); goToSlide(current - 1); startAuto(); });
dots.forEach((dot, i) => dot.addEventListener('click', () => { clearInterval(autoSlide); goToSlide(i); startAuto(); }));
startAuto();

/* ─── Smooth Scroll ──────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

updateTracker();
