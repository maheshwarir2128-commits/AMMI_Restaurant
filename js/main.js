/* ==========================================================================
   AMMI — Shared interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Sticky / compact navbar ---------- */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const panel = document.querySelector('.mobile-panel');
  const closeBtn = document.querySelector('.mobile-close');
  const openPanel = () => { panel?.classList.add('is-open'); document.body.style.overflow = 'hidden'; };
  const closePanel = () => { panel?.classList.remove('is-open'); document.body.style.overflow = ''; };
  toggle?.addEventListener('click', openPanel);
  closeBtn?.addEventListener('click', closePanel);
  panel?.querySelectorAll('a').forEach(a => a.addEventListener('click', closePanel));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Active nav link highlighting ---------- */
  const sections = document.querySelectorAll('main [id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-panel a');
  if ('IntersectionObserver' in window && sections.length) {
    const navIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          link?.classList.add('active');
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => navIo.observe(s));
  }

  /* ---------- Reservation form ---------- */
  const reserveForm = document.getElementById('reserve-form');
  reserveForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('reserve-status');
    const btn = reserveForm.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Confirming…'; }
    setTimeout(() => {
      if (status) {
        status.hidden = false;
        status.textContent = 'We look forward to welcoming you. A member of our team will confirm your reservation shortly.';
      }
      reserveForm.reset();
      if (btn) { btn.disabled = false; btn.textContent = 'Confirm Reservation'; }
    }, 700);
  });

  /* ---------- Newsletter form ---------- */
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      if (btn) { const original = btn.textContent; btn.textContent = 'Subscribed ✓'; setTimeout(() => btn.textContent = original, 2200); }
      form.reset();
    });
  });

  /* ---------- Contact form ---------- */
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('contact-status');
    if (status) { status.hidden = false; status.textContent = 'Thank you — we\'ll get back to you shortly.'; }
    contactForm.reset();
  });
});
