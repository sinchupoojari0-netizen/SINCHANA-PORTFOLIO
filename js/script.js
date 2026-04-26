/* ============================================================
   PORTFOLIO – MAIN JAVASCRIPT
   script.js
   ============================================================
   Sections:
   1. Navbar – active link, scroll shadow, mobile menu
   2. Typing animation
   3. Skill bars animation
   4. Fade-in on scroll (IntersectionObserver)
   5. Contact form validation
   ============================================================ */

/* ── 1. NAVBAR ─────────────────────────────────────────────── */
(function initNavbar() {

  /* Highlight active page link */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a, .nav-mobile a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  /* Add shadow when scrolled */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  /* Mobile hamburger toggle */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    /* Close menu when a link is tapped */
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

})();


/* ── 2. TYPING ANIMATION ────────────────────────────────────── */
(function initTyping() {

  const el = document.getElementById('typing-text');
  if (!el) return;

  /* EDIT TYPING PHRASES HERE */
  const phrases = [
    'Full Stack Developer',
    'Prompt Engineer',
    'UI/UX Enthusiast',
    'Problem Solver',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let deleting    = false;
  const SPEED_TYPE = 90;   /* ms per character while typing */
  const SPEED_DEL  = 45;   /* ms per character while deleting */
  const PAUSE      = 1800; /* ms pause at full phrase */

  function tick() {
    const current = phrases[phraseIndex];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, PAUSE);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(tick, deleting ? SPEED_DEL : SPEED_TYPE);
  }

  tick();

})();


/* ── 3. SKILL BARS ANIMATION ────────────────────────────────── */
(function initSkillBars() {

  /* Uses IntersectionObserver to trigger fill on scroll */
  const fills = document.querySelectorAll('.skill-bar-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const pct  = fill.getAttribute('data-pct') || '0';
        fill.style.width = pct + '%';
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => observer.observe(fill));

})();


/* ── 4. FADE-IN ON SCROLL ───────────────────────────────────── */
(function initFadeIn() {

  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));

})();


/* ── 5. CONTACT FORM VALIDATION ─────────────────────────────── */
(function initContactForm() {

  const form = document.getElementById('contact-form');
  if (!form) return;

  /* Helper: show / clear field error */
  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errEl = document.getElementById(fieldId + '-error');
    if (field)  field.classList.toggle('error', !!message);
    if (errEl)  errEl.textContent = message || '';
  }

  /* Helper: simple email pattern */
  function validEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const message = document.getElementById('message');
    const success = document.getElementById('form-success');

    let valid = true;

    /* Validate name */
    if (!name.value.trim()) {
      setError('name', 'Name is required.');
      valid = false;
    } else if (name.value.trim().length < 2) {
      setError('name', 'Name must be at least 2 characters.');
      valid = false;
    } else {
      setError('name', '');
    }

    /* Validate email */
    if (!email.value.trim()) {
      setError('email', 'Email is required.');
      valid = false;
    } else if (!validEmail(email.value)) {
      setError('email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setError('email', '');
    }

    /* Validate message */
    if (!message.value.trim()) {
      setError('message', 'Message is required.');
      valid = false;
    } else if (message.value.trim().length < 10) {
      setError('message', 'Message must be at least 10 characters.');
      valid = false;
    } else {
      setError('message', '');
    }

    /* If all valid – show success (replace with actual API call) */
    if (valid) {
      if (success) success.classList.add('show');
      form.reset();
      /* REPLACE with your form submission logic (Formspree, EmailJS, etc.) */
      setTimeout(() => {
        if (success) success.classList.remove('show');
      }, 5000);
    }
  });

  /* Clear errors on input */
  ['name', 'email', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => setError(id, ''));
  });

})();


/* ── 6. SMOOTH SCROLL for anchor links ─────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
