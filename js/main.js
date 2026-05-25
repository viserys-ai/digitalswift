// Hero canvas particle network
(function () {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts;

  function init() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    const n = Math.round((W * H) / 22000);
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 130) {
          ctx.beginPath();
          ctx.globalAlpha = (1 - d / 130) * 0.13;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 0.7;
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 0.45;
    ctx.fillStyle = '#ffffff';
    pts.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  init();
  frame();
  window.addEventListener('resize', init);
})();

// Nav mega menu
(function () {
  const toggle = document.getElementById('navToggle');
  const mega = document.getElementById('navMega');
  if (!toggle || !mega) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const opening = !mega.classList.contains('open');
    mega.classList.toggle('open');
    toggle.classList.toggle('open');
    toggle.setAttribute('aria-expanded', opening);
  });

  document.addEventListener('click', () => {
    mega.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });

  mega.addEventListener('click', (e) => e.stopPropagation());
})();

// Live subscription counter
(function () {
  const el = document.getElementById('liveCount');
  if (!el) return;

  const MIN = 2000, MAX = 2500;
  let current = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

  function animateTo(target) {
    const step = target > current ? 1 : -1;
    const interval = setInterval(() => {
      current += step;
      el.textContent = current.toLocaleString('ru-RU');
      if (current === target) clearInterval(interval);
    }, 30);
  }

  el.textContent = current.toLocaleString('ru-RU');

  setInterval(() => {
    const delta = Math.floor(Math.random() * 15) - 7;
    const next = Math.min(MAX, Math.max(MIN, current + delta));
    if (next !== current) animateTo(next);
  }, 2500);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Fade-in on scroll for cards
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );

  document.querySelectorAll('.feature-card, .service-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // Directional scroll animations for "How we work" section
  const howObserver = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        howObserver.unobserve(e.target);
      }
    }),
    { threshold: 0.2 }
  );

  document.querySelectorAll('.how-anim').forEach(el => howObserver.observe(el));

  document.head.insertAdjacentHTML('beforeend', `
    <style>
      .feature-card.visible, .service-card.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    </style>
  `);
});
