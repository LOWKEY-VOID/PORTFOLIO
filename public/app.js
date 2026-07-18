/* ── app.js — Ayyappan.dev ── */

'use strict';

// ── Custom Cursor ────────────────────────────
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = -100, my = -100, rx = -100, ry = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

// Smooth ring follow
(function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
})();

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity     = '0';
  cursorRing.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity     = '1';
  cursorRing.style.opacity = '1';
});

// ── Nav scroll effect ────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── Mobile menu ──────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const navlinks   = document.getElementById('navlinks');

if (menuToggle && navlinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navlinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    // Animate hamburger → X
    const spans = menuToggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.transform = '';
    }
  });

  // Close mobile menu on link click
  navlinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navlinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.querySelectorAll('span').forEach(s => s.style.transform = '');
    });
  });
}

// ── Scroll reveal ────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings within same parent
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Terminal typewriter ───────────────────────
const termLines = [
  { type: 'cmd',  text: 'load_model(', arg: "'stock_predictor'", tail: ')' },
  { type: 'kv',   key: 'status',       val: 'ready' },
  { type: 'kv',   key: 'accuracy',     val: '90.07%' },
  { type: 'kv',   key: 'algorithm',    val: 'neural_network' },
  { type: 'cmd',  text: 'load_model(', arg: "'cv_suite'",        tail: ')' },
  { type: 'kv',   key: 'detection',    val: '85–90%' },
  { type: 'kv',   key: 'fps',          val: '20+' },
  { type: 'cmd',  text: 'get_profile()',arg: '',                 tail: '' },
  { type: 'kv',   key: 'name',         val: '"Ayyappan A"' },
  { type: 'kv',   key: 'status',       val: '"open_to_internships"' },
  { type: 'kv',   key: 'grad_year',    val: '2027' },
];

const termBody = document.getElementById('termBody');
let lineIdx = 0;

function buildLine(l) {
  const div = document.createElement('div');
  if (l.type === 'cmd') {
    div.innerHTML =
      `<span class="t-prompt">❯</span> ` +
      `<span class="t-key">${l.text}</span>` +
      (l.arg ? `<span class="t-str">${l.arg}</span>` : '') +
      `${l.tail}`;
  } else {
    div.innerHTML =
      `  <span class="t-key">${l.key}</span>` +
      `<span style="color:#3d3d3f"> = </span>` +
      `<span class="t-val">${l.val}</span>`;
  }
  return div;
}

function typeLine() {
  if (lineIdx >= termLines.length) {
    // Final blinking cursor
    const end = document.createElement('div');
    end.innerHTML = `<span class="t-prompt">❯</span> <span class="t-caret"></span>`;
    termBody.appendChild(end);
    return;
  }
  termBody.appendChild(buildLine(termLines[lineIdx]));
  lineIdx++;
  setTimeout(typeLine, lineIdx % 3 === 0 ? 520 : 320);
}

// Start after a short delay if termBody exists
if (termBody) {
  setTimeout(typeLine, 800);
}

// ── Active nav link on scroll ─────────────────
const sections = document.querySelectorAll('section[id], header[id], footer[id]');
const navItems = document.querySelectorAll('.navlinks a');

if (navItems.length > 0) {
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(a => a.classList.remove('active'));
        const match = document.querySelector(`.navlinks a[href="#${entry.target.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => activeObserver.observe(s));
}

// ── Contact Form ──────────────────────────────
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

function showError(fieldId, errorId, msg) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  if (field && error) {
    field.classList.add('error');
    error.textContent = msg;
    field.focus();
  }
}
function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  if (field && error) {
    field.classList.remove('error');
    error.textContent = '';
  }
}

if (form && submitBtn && formStatus) {
  // Live clear on input
  ['name', 'email', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        clearError(id, id + 'Error');
        formStatus.className = 'form-status';
        formStatus.textContent = '';
      });
    }
  });

  const validateForm = (name, email, message) => {
    let valid = true;
    if (!name.trim()) { showError('name','nameError','Name is required.'); valid = false; }
    if (!email.trim()) { showError('email','emailError','Email is required.'); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('email','emailError','Enter a valid email.'); valid = false; }
    if (!message.trim()) { showError('message','messageError','Message is required.'); valid = false; }
    else if (message.length > 2000) { showError('message','messageError','Max 2000 characters.'); valid = false; }
    return valid;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    const name    = document.getElementById('name').value;
    const email   = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (!validateForm(name, email, message)) return;

    // Loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');

    try {
      const res = await fetch('https://formsubmit.co/ajax/ayyappanarumugam2006@gmail.com', {
        method:  'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `📬 New Message from ${name} — Portfolio`,
          _template: 'box',
          _captcha: 'false'
        }),
      });
      const data = await res.json();

      if (data.success === 'true' || data.success === true) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓  Message sent! I\'ll get back to you within 48 hours.';
        form.reset();
      } else {
        throw new Error('Something went wrong. Please try again.');
      }
    } catch (err) {
      formStatus.className = 'form-status error';
      formStatus.textContent = '✕  ' + (err.message || 'Could not send message. Please email directly.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove('loading');
    }
  });
}

// ── Theme Toggle Switch ──────────────────────
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

