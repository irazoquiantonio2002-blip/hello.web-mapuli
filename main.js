/* ==========================================================
   MANPULI S.A. DE C.V. — Interactions & Animations
   100% JavaScript nativo + CSS (sin librerías externas)
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  document.body.classList.add('no-scroll');

  const hideLoader = () => {
    loader.classList.add('loader-hidden');
    document.body.classList.remove('no-scroll');
    runHeroEntrance();
  };
  // Da tiempo mínimo al spinner para que se sienta premium, no instantáneo.
  window.addEventListener('load', () => setTimeout(hideLoader, 650));
  // Failsafe por si 'load' tarda demasiado (imágenes pesadas, red lenta).
  setTimeout(hideLoader, 3000);

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
  }));

  /* ---------- Hero entrance sequence (Anime.js) ---------- */
  function runHeroEntrance() {
    const tl = anime.timeline({ easing: 'easeOutExpo' });
    tl.add({ targets: '[hero-el="badge"]', opacity: [0, 1], translateY: [-20, 0], duration: 700 })
      .add({ targets: '[hero-el="title"]', opacity: [0, 1], translateY: [40, 0], duration: 900 }, '-=500')
      .add({ targets: '[hero-el="sub"]', opacity: [0, 1], translateY: [30, 0], duration: 800 }, '-=650')
      .add({ targets: '[hero-el="cta"]', opacity: [0, 1], translateY: [24, 0], duration: 700 }, '-=600')
      .add({ targets: '[hero-el="metrics"] > div', opacity: [0, 1], translateY: [20, 0], delay: anime.stagger(120), duration: 700 }, '-=550')
      .add({ targets: '#heroVisual .hero-image-wrap', opacity: [0, 1], translateX: [60, 0], scale: [0.94, 1], duration: 1000 }, '-=1100')
      .add({ targets: '.float-card', opacity: [0, 1], translateY: [20, 0], scale: [0.85, 1], delay: anime.stagger(150), duration: 700 }, '-=500');
  }

  /* ---------- Floating particles (puntos sutiles en el hero) ---------- */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const count = window.matchMedia('(max-width: 768px)').matches ? 12 : 24;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = (Math.random() * 3 + 1.5).toFixed(1);
      p.style.setProperty('--size', `${size}px`);
      p.style.setProperty('--dur', `${(Math.random() * 4 + 5).toFixed(1)}s`);
      p.style.setProperty('--delay', `${(Math.random() * 4).toFixed(1)}s`);
      p.style.setProperty('--op', (Math.random() * 0.4 + 0.15).toFixed(2));
      p.style.top = `${Math.random() * 100}%`;
      p.style.left = `${Math.random() * 100}%`;
      particlesContainer.appendChild(p);
    }
  }

  /* ---------- Light 3D tilt + parallax on mouse move (desktop) ---------- */
  const heroSection = document.getElementById('inicio');
  const heroVisual = document.getElementById('heroVisual');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  let rafId = null;

  if (heroSection && window.matchMedia('(min-width: 1024px)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = heroSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        if (heroVisual) {
          const wrap = heroVisual.querySelector('.hero-image-wrap');
          if (wrap) wrap.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        }

        parallaxEls.forEach(el => {
          const strength = parseFloat(el.dataset.parallax) || 10;
          // Se usa la propiedad independiente 'translate' (no 'transform') para no
          // pisar la animación CSS de flotación que ya controla 'transform: rotate()'.
          el.style.translate = `${x * strength}px ${y * strength}px`;
        });
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      if (heroVisual) {
        const wrap = heroVisual.querySelector('.hero-image-wrap');
        if (wrap) wrap.style.transform = 'rotateY(0deg) rotateX(0deg)';
      }
      parallaxEls.forEach(el => { el.style.translate = '0px 0px'; });
    });
  }

  /* ---------- Scroll reveal (IntersectionObserver + Anime.js stagger) ---------- */
  document.querySelectorAll('.grid, .max-w-4xl, .max-w-2xl').forEach(group => {
    const cards = group.hasAttribute('data-reveal')
      ? [group]
      : group.querySelectorAll('[data-reveal]');
    if (!cards.length) return;
    const groupObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        anime({
          targets: cards,
          opacity: [0, 1],
          translateY: [30, 0],
          delay: anime.stagger(100),
          duration: 700,
          easing: 'easeOutCubic',
        });
        groupObserver.disconnect();
      }
    }, { threshold: 0.15 });
    groupObserver.observe(group);
  });

  /* ---------- Contact form (demo submit -> WhatsApp) ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const [name, phone, message] = form.querySelectorAll('input, textarea');
      const text = encodeURIComponent(
        `Hola, soy ${name.value}. Mi teléfono es ${phone.value}. ${message.value}`
      );
      window.open(`https://wa.me/5214428483640?text=${text}`, '_blank');
    });
  }

});
