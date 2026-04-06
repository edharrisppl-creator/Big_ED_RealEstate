/* ============================================================
   BIG ED REALTY — site.js
   Handles: mobile nav, active links, scroll effects,
            form validation & submission feedback,
            scroll-reveal animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ─────────────────────────────────────────
     1. Hamburger / Mobile Navigation
  ───────────────────────────────────────── */
  var hamburger = document.querySelector('.hamburger');
  var mainNav   = document.querySelector('.main-nav');

  function openNav() {
    hamburger.classList.add('open');
    mainNav.classList.add('open');
    document.body.classList.add('nav-open');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeNav() {
    hamburger.classList.remove('open');
    mainNav.classList.remove('open');
    document.body.classList.remove('nav-open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      if (hamburger.classList.contains('open')) { closeNav(); } else { openNav(); }
    });

    // Close when any nav link is clicked
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && hamburger.classList.contains('open')) { closeNav(); }
    });
  }

  /* ─────────────────────────────────────────
     2. Active Navigation Link
  ───────────────────────────────────────── */
  var currentFile = window.location.pathname.split('/').pop().toLowerCase();
  if (currentFile === '' || currentFile === 'index.html') { currentFile = 'index.html'; }

  document.querySelectorAll('.main-nav a').forEach(function (link) {
    var href = (link.getAttribute('href') || '').toLowerCase();
    if (href === currentFile) { link.classList.add('active'); }
  });

  /* ─────────────────────────────────────────
     3. Sticky Header Shadow on Scroll
  ───────────────────────────────────────── */
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });
  }

  /* ─────────────────────────────────────────
     4. Scroll-Reveal Animation
  ───────────────────────────────────────── */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10 });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // Fallback: reveal everything immediately
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ─────────────────────────────────────────
     5. Form Validation & Submission Feedback
  ───────────────────────────────────────── */
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Clear previous error states
      form.querySelectorAll('input, select, textarea').forEach(function (f) {
        f.style.borderColor = '';
      });

      var formType = form.getAttribute('data-form');
      var valid    = true;

      // Required field check
      form.querySelectorAll('[required]').forEach(function (field) {
        if (!field.value.trim()) {
          field.style.borderColor = '#C62828';
          valid = false;
        }
      });

      // Email format check
      var emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailField.value.trim())) {
          emailField.style.borderColor = '#C62828';
          valid = false;
          showMessage(form, 'Please enter a valid email address.', 'error');
          return;
        }
      }

      if (!valid) {
        showMessage(form, 'Please fill in all required fields.', 'error');
        return;
      }

      // Success
      showMessage(form, getSuccessMessage(formType), 'success');
      form.reset();
    });
  });

  function getSuccessMessage(type) {
    switch (type) {
      case 'contact':
        return 'Thank you for reaching out! Ed will personally follow up with you very soon.';
      case 'application':
        return 'Application received! We\'ll review your experience level and connect you with the right class track. Talk soon.';
      case 'priority':
        return 'Priority call request received. Expect a personal call from Ed shortly — thank you!';
      default:
        return 'Submitted successfully. Thank you!';
    }
  }

  function showMessage(form, msg, type) {
    var el = form.querySelector('.form-message');
    if (!el) {
      el = document.createElement('div');
      el.className = 'form-message';
      form.appendChild(el);
    }
    el.textContent = msg;
    el.className   = 'form-message form-message--' + type;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (type === 'success') {
      setTimeout(function () {
        el.className  = 'form-message';
        el.textContent = '';
      }, 8000);
    }
  }

  /* ─────────────────────────────────────────
     6. Smooth Anchor Scroll (priority section)
  ───────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
