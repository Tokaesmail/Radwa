/* ================================================================
   script.js — رضوى عيد ميلاد سعيد 🦋
================================================================ */

/* ================================================================
   1. MATRIX RAIN
================================================================ */
const mCanvas = document.getElementById('matrix-canvas');
const mCtx = mCanvas.getContext('2d');

function resizeMatrix() {
  mCanvas.width = window.innerWidth;
  mCanvas.height = window.innerHeight;
}
resizeMatrix();
window.addEventListener('resize', resizeMatrix);

const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789♥★♦';
const fontSize = 14;
let cols = Math.floor(mCanvas.width / fontSize);
let drops = Array(cols).fill(1);

function drawMatrix() {
  mCtx.fillStyle = 'rgba(0,0,0,0.05)';
  mCtx.fillRect(0, 0, mCanvas.width, mCanvas.height);
  mCtx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)];
    const brightness = Math.random();
    if (brightness > 0.95) {
      mCtx.fillStyle = '#ffffff';
    } else if (brightness > 0.7) {
      mCtx.fillStyle = '#ff90d0';
    } else {
      mCtx.fillStyle = 'rgba(255,79,184,0.6)';
    }
    mCtx.fillText(char, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > mCanvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

let matrixInterval = setInterval(drawMatrix, 35);

/* ================================================================
   2. MATRIX INTRO SEQUENCE (countdown → HAPPY → BIRTHDAY → RoRo)
================================================================ */
const countdown = document.getElementById('matrixCountdown');
const bigText   = document.getElementById('matrixBig');
const heartEl   = document.getElementById('matrixHeart');
const enterBtn  = document.getElementById('enterBtn');

const sequence = [
  { delay: 500,  action: () => { countdown.textContent = '3'; countdown.classList.add('show'); } },
  { delay: 1500, action: () => { countdown.textContent = '2'; } },
  { delay: 2500, action: () => { countdown.textContent = '1'; } },
  { delay: 3500, action: () => {
    countdown.classList.remove('show');
    setTimeout(() => { countdown.textContent = ''; }, 300);
    setTimeout(() => {
      bigText.textContent = 'HAPPY';
      bigText.classList.add('show');
    }, 300);
  }},
  { delay: 4700, action: () => {
    bigText.textContent = 'BIRTHDAY';
  }},
  { delay: 5900, action: () => {
    bigText.textContent = 'RoRo';
    bigText.style.fontSize = 'clamp(5rem, 22vw, 12rem)';
    bigText.style.letterSpacing = '0.1em';
  }},
  { delay: 7200, action: () => { heartEl.classList.add('show'); }},
  { delay: 8000, action: () => { enterBtn.classList.add('show'); }},
];

sequence.forEach(({ delay, action }) => setTimeout(action, delay));

/* ================================================================
   3. ENTER SITE — ينهي الـ matrix ويفتح الـ splash
================================================================ */
function enterSite() {
  clearInterval(matrixInterval);
  const intro = document.getElementById('matrix-intro');
  intro.style.opacity = '0';
  intro.style.transition = 'opacity 0.8s ease';
  setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('splash').classList.remove('hidden');
    startParticles();
  }, 800);
}

/* ================================================================
   4. PARTICLES — نجوم الـ Splash
================================================================ */
let pCanvas, pCtx, particles = [];

function startParticles() {
  pCanvas = document.getElementById('particles');
  pCtx = pCanvas.getContext('2d');
  pCanvas.width = innerWidth;
  pCanvas.height = innerHeight;
  particles = Array.from({ length: 80 }, () => ({
    x: Math.random() * pCanvas.width,
    y: Math.random() * pCanvas.height,
    r: 0.5 + Math.random() * 1.5,
    phase: Math.random() * Math.PI * 2,
    speed: 0.003 + Math.random() * 0.006
  }));
  animateParticles();
}

function animateParticles() {
  if (!pCtx) return;
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  particles.forEach(p => {
    p.phase += p.speed;
    const alpha = 0.2 + 0.8 * Math.abs(Math.sin(p.phase));
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(255,100,200,${alpha * 0.7})`;
    pCtx.fill();
  });
  requestAnimationFrame(animateParticles);
}

/* ================================================================
   5. OPEN MAIN SITE — الستارة السينمائية
================================================================ */
document.getElementById('openBtn').addEventListener('click', openSite);

function openSite() {
  const btn = document.getElementById('openBtn');
  btn.disabled = true;
  btn.style.opacity = '0.5';

  const cL = document.getElementById('curtainL');
  const cR = document.getElementById('curtainR');
  cL.classList.add('show');
  cR.classList.add('show');

  setTimeout(() => {
    document.getElementById('splash').classList.add('gone');
    document.getElementById('mainSite').classList.remove('hidden');

    setTimeout(() => {
      cL.classList.remove('show');
      cR.classList.remove('show');
      cL.classList.add('hide');
      cR.classList.add('hide');

      launchConfetti();
      drawHeroButterflies();
      observeSections();
      bindPhotoClicks();

      setTimeout(() => {
        cL.style.display = 'none';
        cR.style.display = 'none';
      }, 1000);
    }, 200);
  }, 800);
}

/* ================================================================
   6. HERO BUTTERFLIES
================================================================ */
function drawHeroButterflies() {
  const container = document.getElementById('bgB');
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('span');
    b.textContent = ['🦋','🌸','✦','🌺','💗'][Math.floor(Math.random() * 5)];
    const size = 12 + Math.random() * 22;
    b.style.cssText = `
      position:absolute;font-size:${size}px;
      left:${Math.random()*100}%;top:${Math.random()*100}%;
      opacity:${0.04+Math.random()*0.1};
      animation:bfFloat ${8+Math.random()*14}s ${Math.random()*6}s ease-in-out infinite alternate;
      pointer-events:none;
    `;
    container.appendChild(b);
  }
  if (!document.getElementById('bfStyle')) {
    const st = document.createElement('style');
    st.id = 'bfStyle';
    st.textContent = `@keyframes bfFloat{from{transform:translate(0,0) rotate(-5deg)}to{transform:translate(20px,-40px) rotate(8deg)}}`;
    document.head.appendChild(st);
  }
}

/* ================================================================
   7. CONFETTI
================================================================ */
const cCanvas = document.getElementById('confetti-canvas');
const cCtx = cCanvas.getContext('2d');
let confetti = [];
let confettiRunning = false;
const COLORS = ['#ff4fb8','#ff90d0','#ffb3e0','#d4a05a','#f0c87a','#fff0f8'];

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
  confetti = Array.from({ length: 120 }, makePiece);
  confettiRunning = true;
  runConfetti();
}

function runConfetti() {
  if (!confettiRunning) return;
  cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  confetti.forEach((p, i) => {
    p.y += p.vy; p.x += p.vx; p.rot += p.rSpeed;
    cCtx.save();
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rot * Math.PI / 180);
    cCtx.globalAlpha = p.alpha;
    cCtx.fillStyle = p.color;
    cCtx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    cCtx.restore();
    if (p.y > cCanvas.height + 20) confetti[i] = makePiece();
  });
  requestAnimationFrame(runConfetti);
}

function celebrate() {
  confetti = Array.from({ length: 200 }, makePiece);
  confettiRunning = true;
  runConfetti();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ================================================================
   8. SCROLL REVEAL
================================================================ */
function observeSections() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ================================================================
   9. PHOTO LIGHTBOX CLICKS
================================================================ */
function bindPhotoClicks() {
  document.querySelectorAll('.pi img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', e => {
      e.stopPropagation();
      openLb(img.src);
    });
  });
}

/* ================================================================
   10. LIGHTBOX
================================================================ */
function openLb(src) {
  document.getElementById('lb-img').src = src;
  document.getElementById('lb').classList.add('open');
}

function closeLb() {
  document.getElementById('lb').classList.remove('open');
}

/* ================================================================
   11. KEYBOARD SHORTCUTS
================================================================ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLb();
});
