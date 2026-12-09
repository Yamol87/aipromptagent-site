// Lightweight interactivity: header state, scroll reveal, parallax, "try a prompt" demo.
// No libraries. Everything degrades to static server-rendered HTML.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// 1. Overlay header turns solid after the top of the hero.
const header = document.querySelector<HTMLElement>('.header');
if (header && document.body.classList.contains('overlay-header')) {
  const setScrolled = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
}

// 2. Fade/slide-in on scroll.
const revealItems = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
if (revealItems.length) {
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    revealItems.forEach((el) => io.observe(el));
  }
}

// 3. Subtle parallax on full-bleed backgrounds (only while on screen).
const layers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
if (layers.length && !reduceMotion.matches) {
  const visible = new Set<HTMLElement>();
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    visible.forEach((el) => {
      const section = el.closest('section') ?? el;
      const rect = section.getBoundingClientRect();
      const speed = Number(el.dataset.parallax || 0.15);
      // -1 when the section is below the viewport, +1 when above it.
      const progress = (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2);
      const shift = Math.max(-1, Math.min(1, progress)) * speed * 0.3 * rect.height;
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    });
  };
  const request = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target.querySelector<HTMLElement>('[data-parallax]');
      if (!el) return;
      if (entry.isIntersecting) visible.add(el);
      else visible.delete(el);
    });
    request();
  });
  layers.forEach((el) => io.observe(el.closest('section') ?? el));
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
}

// 4. "Try a prompt": live fill-in-the-blanks with Copy.
document.querySelectorAll<HTMLElement>('[data-prompt-demo]').forEach((root) => {
  const template = decodeURIComponent(root.dataset.template ?? '');
  const output = root.querySelector<HTMLElement>('[data-demo-output]');
  const copy = root.querySelector<HTMLButtonElement>('[data-demo-copy]');
  const inputs = [...root.querySelectorAll<HTMLInputElement>('[data-slot-input]')];
  if (!template || !output || !copy || inputs.length === 0) return;

  const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const keys = new Set(inputs.map((input) => input.dataset.slotInput));

  const render = (changed?: string) => {
    const values = new Map(inputs.map((input) => [input.dataset.slotInput, input.value.trim()]));
    let html = '';
    let plain = '';
    let last = 0;
    for (const match of template.matchAll(/\[([^\]]+)\]/g)) {
      const key = match[1];
      const before = template.slice(last, match.index);
      html += escape(before);
      plain += before;
      const value = keys.has(key) ? values.get(key) : '';
      if (value) {
        html += `<mark class="fill${key === changed && !reduceMotion.matches ? ' is-flash' : ''}" data-slot="${escape(key)}">${escape(value)}</mark>`;
        plain += value;
      } else {
        html += `<span class="ph">[${escape(key)}]</span>`;
        plain += `[${key}]`;
      }
      last = (match.index ?? 0) + match[0].length;
    }
    html += escape(template.slice(last));
    plain += template.slice(last);
    output.innerHTML = html;
    copy.dataset.copy = encodeURIComponent(plain);
    if (changed) {
      window.setTimeout(() => output.querySelectorAll('.is-flash').forEach((el) => el.classList.remove('is-flash')), 350);
    }
  };

  inputs.forEach((input) => input.addEventListener('input', () => render(input.dataset.slotInput)));
  render();
});

// 5. Ambient hero starfield: three depth layers drifting slowly, twinkling,
//    nudged by the pointer; a rare shooting star. Paused off-screen, in hidden
//    tabs and under reduced motion (one static frame instead).
const starCanvas = document.querySelector<HTMLCanvasElement>('[data-starfield]');
if (starCanvas) {
  const ctx = starCanvas.getContext('2d');
  type Star = { x: number; y: number; r: number; a: number; tw: number; layer: number };
  const layers = [
    { speed: 0.004, depth: 6, count: 0.00012 },
    { speed: 0.009, depth: 14, count: 0.00006 },
    { speed: 0.018, depth: 26, count: 0.00002 },
  ];
  let stars: Star[] = [];
  let w = 0;
  let h = 0;
  let dpr = 1;
  let px = 0;
  let py = 0;
  let tx = 0;
  let ty = 0;
  let running = false;
  let onScreen = true;
  let last = 0;
  let shoot: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
  let nextShoot = performance.now() + 4000;

  const resize = () => {
    const rect = starCanvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    starCanvas.width = Math.round(w * dpr);
    starCanvas.height = Math.round(h * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = [];
    layers.forEach((layer, index) => {
      const n = Math.min(260, Math.round(w * h * layer.count));
      for (let i = 0; i < n; i += 1) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.85,
          r: 0.35 + Math.random() * (0.5 + index * 0.45),
          a: 0.35 + Math.random() * 0.6,
          tw: Math.random() * Math.PI * 2,
          layer: index,
        });
      }
    });
  };

  const draw = (time: number) => {
    if (!ctx) return;
    const dt = last ? Math.min(64, time - last) : 16;
    last = time;
    px += (tx - px) * 0.04;
    py += (ty - py) * 0.04;
    ctx.clearRect(0, 0, w, h);
    for (const star of stars) {
      const layer = layers[star.layer];
      if (!reduceMotion.matches) {
        star.x -= layer.speed * dt;
        if (star.x < -4) star.x = w + 4;
        star.tw += dt * 0.0016;
      }
      const alpha = star.a * (0.7 + 0.3 * Math.sin(star.tw));
      const x = star.x + px * layer.depth;
      const y = star.y + py * layer.depth;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = star.layer === 2 ? '#dbe7ff' : '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, star.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduceMotion.matches) {
      if (!shoot && time > nextShoot) {
        shoot = { x: w * (0.35 + Math.random() * 0.6), y: h * Math.random() * 0.35, vx: -0.9, vy: 0.32, life: 1 };
      }
      if (shoot) {
        const tail = 90;
        const grad = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * tail, shoot.y - shoot.vy * tail);
        grad.addColorStop(0, `rgba(220,232,255,${0.9 * shoot.life})`);
        grad.addColorStop(1, 'rgba(220,232,255,0)');
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(shoot.x, shoot.y);
        ctx.lineTo(shoot.x - shoot.vx * tail, shoot.y - shoot.vy * tail);
        ctx.stroke();
        shoot.x += shoot.vx * dt;
        shoot.y += shoot.vy * dt;
        shoot.life -= dt / 1400;
        if (shoot.life <= 0 || shoot.x < -100) {
          shoot = null;
          nextShoot = time + 6000 + Math.random() * 8000;
        }
      }
    }
    ctx.globalAlpha = 1;
    if (running) window.requestAnimationFrame(draw);
  };

  const start = () => {
    if (running || reduceMotion.matches || !onScreen || document.hidden) return;
    running = true;
    last = 0;
    window.requestAnimationFrame(draw);
  };
  const stop = () => {
    running = false;
  };

  resize();
  draw(performance.now());
  start();
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      draw(performance.now());
    }, 150);
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? true;
    if (onScreen) start();
    else stop();
  }).observe(starCanvas);
  reduceMotion.addEventListener?.('change', () => {
    stop();
    draw(performance.now());
    start();
  });
  window.addEventListener(
    'pointermove',
    (event) => {
      if (reduceMotion.matches) return;
      tx = (event.clientX / window.innerWidth - 0.5) * -1;
      ty = (event.clientY / window.innerHeight - 0.5) * -1;
    },
    { passive: true },
  );
}

// 6. Product cards: 3D tilt + cursor-following glow (mouse/pen only).
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
if (canHover.matches && !reduceMotion.matches) {
  document.querySelectorAll<HTMLElement>('.pack-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      card.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${((x - 0.5) * 9).toFixed(2)}deg`);
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  });
}

// 7. Promo video: choose 16:9 or 9:16 by viewport, load only when near the viewport,
//    muted autoplay loop while visible (not under reduced motion; controls always available).
document.querySelectorAll<HTMLVideoElement>('[data-lazy-video]').forEach((video) => {
  const mobile = window.matchMedia(video.dataset.mobileQuery ?? '(max-width: 719px)');
  const load = () => {
    if (video.dataset.loaded) return;
    video.dataset.loaded = 'true';
    video.src = (mobile.matches && video.dataset.srcMobile) || video.dataset.src || '';
    video.load();
  };
  new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) {
        load();
        if (!reduceMotion.matches) {
          video.muted = true;
          video.play().catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
      }
    },
    { rootMargin: '200px 0px', threshold: 0.25 },
  ).observe(video);
});
