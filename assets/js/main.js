/* ==========================================================================
   Propuesta de rediseño · Dra. Sandra Hermida
   Revelados progresivos, parallax sutil, filtros de tratamientos,
   microinteracciones y formulario conectado a WhatsApp.
   ========================================================================== */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const curtain = document.querySelector('.page-curtain');

  /* --- Telón de carga --- */
  if (curtain) {
    const remove = () => curtain.remove();
    if (reduceMotion) remove();
    else window.setTimeout(remove, 1400);
  }

  /* --- Cabecera al hacer scroll --- */
  const onScrollHeader = () => header && header.classList.toggle('is-scrolled', window.scrollY > 28);
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* --- Menú móvil --- */
  const setMenu = (open) => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('is-locked', open);
    if (open) {
      const first = mobileMenu.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    } else {
      toggle.focus({ preventScroll: true });
    }
  };

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    mobileMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) setMenu(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980 && mobileMenu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* --- Revelado progresivo al hacer scroll --- */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  revealItems.forEach((el, index) => {
    if (!el.style.getPropertyValue('--delay')) {
      el.style.setProperty('--delay', `${Math.min((index % 4) * 75, 225)}ms`);
    }
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach((el) => io.observe(el));

    // Red de seguridad: si el usuario salta secciones o hace scroll muy rápido,
    // ningún bloque queda oculto por encima del viewport.
    let revealTick = false;
    const revealPassed = () => {
      const limit = window.innerHeight * 0.95;
      revealItems.forEach((el) => {
        if (el.classList.contains('is-visible') || el.classList.contains('is-hidden')) return;
        if (el.getBoundingClientRect().top < limit) el.classList.add('is-visible');
      });
      revealTick = false;
    };
    window.addEventListener('scroll', () => {
      if (!revealTick) { revealTick = true; requestAnimationFrame(revealPassed); }
    }, { passive: true });
    window.addEventListener('resize', revealPassed, { passive: true });
    revealPassed();
  }

  /* --- Parallax sutil en fotografías --- */
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!reduceMotion && parallaxItems.length) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      parallaxItems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > vh + 160) return;
        const speed = parseFloat(el.dataset.parallax) || 0.08;
        const offset = Math.max(-28, Math.min(28, (rect.top + rect.height / 2 - vh / 2) * speed));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* --- Resplandor siguiendo el puntero en tarjetas --- */
  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.soft-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
      });
    });
  }

  /* --- Filtros y despliegue de tratamientos --- */
  const filters = Array.from(document.querySelectorAll('.filter'));
  const rows = Array.from(document.querySelectorAll('.treatment-row'));
  const toggleAll = document.getElementById('toggle-all-treatments');
  let activeFilter = 'all';
  let showAll = false;
  const DEFAULT_VISIBLE = 8;

  const applyTreatments = () => {
    let visible = 0;
    rows.forEach((row, index) => {
      const match = activeFilter === 'all' || row.dataset.cat === activeFilter;
      const isShown = match && (activeFilter !== 'all' || showAll || index < DEFAULT_VISIBLE);
      row.classList.toggle('is-hidden', !isShown);
      if (isShown) {
        visible += 1;
        row.classList.add('is-visible');
      }
    });
    if (toggleAll) {
      const canExpand = activeFilter === 'all' && !showAll;
      toggleAll.hidden = activeFilter !== 'all';
      toggleAll.setAttribute('aria-expanded', String(showAll));
      toggleAll.innerHTML = showAll
        ? 'Mostrar solo los destacados <span class="btn__arrow" aria-hidden="true">↑</span>'
        : `Mostrar los ${rows.length} tratamientos <span class="btn__arrow" aria-hidden="true">↓</span>`;
      toggleAll.disabled = !canExpand && !showAll;
    }
    return visible;
  };

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filters.forEach((f) => {
        const active = f === btn;
        f.classList.toggle('is-active', active);
        f.setAttribute('aria-selected', String(active));
      });
      applyTreatments();
    });
  });

  if (toggleAll) {
    toggleAll.addEventListener('click', () => {
      showAll = !showAll;
      applyTreatments();
    });
  }
  applyTreatments();

  /* --- Formulario de contacto → WhatsApp (sin backend ficticio) --- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const treatment = form.elements.treatment.value.trim();
      const message = form.elements.message.value.trim();
      if (!name) {
        if (status) status.textContent = 'Indícanos tu nombre para preparar el mensaje.';
        form.elements.name.focus();
        return;
      }
      const text = [
        `Hola, soy ${name}.`,
        `Me gustaría solicitar información sobre ${treatment} en la clínica de la Dra. Sandra Hermida.`,
        message ? `Mi consulta: ${message}` : ''
      ].filter(Boolean).join(' ');
      const url = `https://wa.me/34613648547?text=${encodeURIComponent(text)}`;
      if (status) status.textContent = 'Abriendo WhatsApp…';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
