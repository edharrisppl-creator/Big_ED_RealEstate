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
      if (e.key === 'Escape' && hamburger.classList.contains('open')) { closeNav(); hamburger.focus(); }
    });

    // Release the scroll lock when rotating a tablet or resizing to desktop.
    window.matchMedia('(max-width: 960px)').addEventListener('change', function (event) {
      if (!event.matches) { closeNav(); }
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

      openEmailDraft(form, formType);
      showMessage(form, getSuccessMessage(formType), 'success');
    });
  });

  function getSuccessMessage(type) {
    switch (type) {
      case 'contact':
        return 'Your email program should open with your message. Review it, then select Send to contact Ed.';
      case 'application':
        return 'Your email program should open with your registration request. Review it, then select Send to contact Ed.';
      case 'priority':
        return 'Your email program should open with your call request. Review it, then select Send to contact Ed.';
      default:
        return 'Your email program should open. Review the message, then select Send.';
    }
  }

  function openEmailDraft(form, type) {
    var subjects = {
      contact: "QRTS Investments website inquiry for Ed Harris",
      application: "QRTS Investments class registration request",
      priority: "QRTS Investments personal call request for Ed Harris"
    };
    var labels = {
      first_name: 'First name',
      last_name: 'Last name',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      interest: 'Area of interest',
      timeline: 'Timeline',
      contact_method: 'Preferred contact method',
      message: 'Message',
      experience_level: 'Experience level',
      interest_area: 'Class interest',
      goal: 'Main goal',
      referral: 'Referral source',
      notes: 'Additional notes',
      best_time: 'Best time to call'
    };
    var lines = [];

    new FormData(form).forEach(function (value, key) {
      if (String(value).trim()) {
        lines.push((labels[key] || key) + ': ' + String(value).trim());
      }
    });

    var subject = subjects[type] || "QRTS Investments website inquiry";
    var href = 'mailto:edharrissells@yahoo.com?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\n\n'));
    window.location.href = href;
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
