/* ================================================================
   script.js — كل التفاعل والحركات
   ================================================================ */

/* ================================================================
   1. PARTICLES — جسيمات الـ Splash (نجوم صغيرة ذهبية)
   ✏️ عدّلي COUNT لتغيير عدد النجوم
   ================================================================ */
const pCanvas = document.getElementById('particles');
const pCtx = pCanvas.getContext('2d');
let particles = [];
const COUNT = 80;

function resizeP() { pCanvas.width = innerWidth; pCanvas.height = innerHeight; }
resizeP();
window.addEventListener('resize', resizeP);

function makeParticle() {
  return {
    x: Math.random() * pCanvas.width,
    y: Math.random() * pCanvas.height,
    r: 0.5 + Math.random() * 1.5,
    opacity: Math.random(),
    speed: 0.003 + Math.random() * 0.006,
    phase: Math.random() * Math.PI * 2
  };
}

particles = Array.from({ length: COUNT }, makeParticle);

function animateParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  particles.forEach(p => {
    p.phase += p.speed;
    const alpha = 0.2 + 0.8 * Math.abs(Math.sin(p.phase));
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(212,160,90,${alpha * 0.7})`;
    pCtx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ================================================================
   2. OPEN SITE — فتح الموقع (الستارة السينمائية)
   ================================================================ */
document.getElementById('openBtn').addEventListener('click', openSite);

function openSite() {
  const btn = document.getElementById('openBtn');
  btn.disabled = true;
  btn.style.opacity = '0.5';

  // 1. الستارة تنزل (تغطي الشاشة)
  const cL = document.getElementById('curtainL');
  const cR = document.getElementById('curtainR');
  cL.classList.add('show');
  cR.classList.add('show');

  setTimeout(() => {
    // 2. إخفاء الـ Splash وإظهار الموقع
    document.getElementById('splash').classList.add('gone');
    document.getElementById('mainSite').classList.remove('hidden');

    // 3. الستارة تفتح
    setTimeout(() => {
      cL.classList.remove('show');
      cR.classList.remove('show');
      cL.classList.add('hide');
      cR.classList.add('hide');

      // 4. ابدأ الـ confetti والـ butterflies
      launchConfetti();
      drawHeroButterflies();
      observeSections();

      // 5. بعد ثانيتين الستارة تختفي تمامًا
      setTimeout(() => {
        cL.style.display = 'none';
        cR.style.display = 'none';
      }, 1000);
    }, 200);
  }, 800);
}

/* ================================================================
   3. HERO BUTTERFLIES — فراشات خلفية في الـ Hero
   ✏️ عدّلي NUM_B لتغيير عدد الفراشات
   ================================================================ */
const NUM_B = 12;

function drawHeroButterflies() {
  const container = document.getElementById('bgB');
  for (let i = 0; i < NUM_B; i++) {
    const b = document.createElement('span');
    const emojis = ['🦋', '🌸', '✦', '🦋', '🌺'];
    b.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    b.className = 'bf';

    const size = 12 + Math.random() * 22;
    const left = Math.random() * 100;
    const top  = Math.random() * 100;
    const dur  = 8 + Math.random() * 14;
    const del  = Math.random() * 6;

    b.style.cssText = `
      position: absolute;
      font-size: ${size}px;
      left: ${left}%;
      top: ${top}%;
      opacity: ${0.04 + Math.random() * 0.1};
      animation: bfFloat ${dur}s ${del}s ease-in-out infinite alternate;
      pointer-events: none;
    `;
    container.appendChild(b);
  }

  // إضافة الـ keyframe لو مش موجودة
  if (!document.getElementById('bfStyle')) {
    const st = document.createElement('style');
    st.id = 'bfStyle';
    st.textContent = `
      @keyframes bfFloat {
        from { transform: translate(0,0) rotate(-5deg); }
        to   { transform: translate(${Math.random() > 0.5 ? '+' : '-'}30px, -40px) rotate(8deg); }
      }
    `;
    document.head.appendChild(st);
  }
}

/* ================================================================
   4. CONFETTI — الـ confetti في الـ Hero
   ✏️ عدّلي PIECES لتغيير كثافة الـ confetti
   ================================================================ */
const cCanvas = document.getElementById('confetti-canvas');
const cCtx = cCanvas.getContext('2d');
let confetti = [];
let confettiRunning = false;

const PIECES = 100;
const COLORS = ['#d4a05a','#f0c87a','#e8749a','#f4a0bc','#fdf6ee'];

function resizeC() { cCanvas.width = innerWidth; cCanvas.height = innerHeight; }
resizeC();
window.addEventListener('resize', resizeC);

function makePiece() {
  return {
    x: Math.random() * cCanvas.width,
    y: -10 - Math.random() * 200,
    w: 5 + Math.random() * 7,
    h: 3 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 2,
    vy: 1.5 + Math.random() * 3.5,
    rot: Math.random() * 360,
    rSpeed: (Math.random() - 0.5) * 5,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: 0.7 + Math.random() * 0.3
  };
}

function launchConfetti() {
  confetti = Array.from({ length: PIECES }, makePiece);
  confettiRunning = true;
  runConfetti();
}

function runConfetti() {
  if (!confettiRunning) return;
  cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  confetti.forEach((p, i) => {
    p.y  += p.vy;
    p.x  += p.vx;
    p.rot += p.rSpeed;
    cCtx.save();
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rot * Math.PI / 180);
    cCtx.globalAlpha = p.alpha;
    cCtx.fillStyle = p.color;
    cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    cCtx.restore();
    if (p.y > cCanvas.height + 20) confetti[i] = makePiece();
  });
  requestAnimationFrame(runConfetti);
}

/* ================================================================
   5. CELEBRATE — زر الاحتفال
   ================================================================ */
function celebrate() {
  confetti = Array.from({ length: PIECES * 2 }, makePiece);
  confettiRunning = true;
  runConfetti();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ================================================================
   6. SCROLL REVEAL — الظهور عند الـ scroll
   ================================================================ */
function observeSections() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ================================================================
   7. LIGHTBOX — تكبير الصور
   ================================================================ */
document.querySelectorAll('.pi img').forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', e => {
    e.stopPropagation();
    document.getElementById('lb-img').src = img.src;
    document.getElementById('lb').classList.add('open');
  });
});

function closeLb() {
  document.getElementById('lb').classList.remove('open');
}

/* ================================================================
   8. KEYBOARD
   ================================================================ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLb();
  if (e.key === 'Enter') {
    const btn = document.getElementById('openBtn');
    if (btn && !btn.disabled) openSite();
  }
});
