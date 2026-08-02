/* ── app.js — Ayyappan.dev ── */

'use strict';

// ── 1. Smooth Anchor Navigation ──────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ── 2. Top Scroll Progress Bar & Nav Scroll ──
const scrollProgress = document.getElementById('scrollProgress');
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  
  if (scrollProgress) {
    scrollProgress.style.width = progress + '%';
  }

  if (nav) {
    nav.classList.toggle('scrolled', scrollTop > 20);
  }
}, { passive: true });

// ── 3. Dynamic Hero Word Cycler ──────────────
const heroCycler = document.getElementById('heroCycler');
if (heroCycler) {
  const words = ['learn.', 'predict.', 'scale.', 'deliver.'];
  let wordIdx = 0;

  setInterval(() => {
    heroCycler.style.opacity = '0';
    heroCycler.style.transform = 'translateY(-12px)';

    setTimeout(() => {
      wordIdx = (wordIdx + 1) % words.length;
      heroCycler.textContent = words[wordIdx];
      heroCycler.style.opacity = '1';
      heroCycler.style.transform = 'translateY(0)';
    }, 300);
  }, 2600);
}

// ── 4. Engineering Hub Tabs ──────────────────
const hubTabs = document.querySelectorAll('.hub-tab');
const tabPanels = document.querySelectorAll('.tab-panel');

hubTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetId = 'tab-' + tab.dataset.tab;

    hubTabs.forEach(t => t.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    const targetPanel = document.getElementById(targetId);
    if (targetPanel) targetPanel.classList.add('active');
  });
});

// ── 5. Mobile Menu Toggle ────────────────────
const menuToggle = document.getElementById('menuToggle');
const navlinks = document.getElementById('navlinks');

if (menuToggle && navlinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navlinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    const spans = menuToggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.transform = '';
    }
  });

  navlinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navlinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.querySelectorAll('span').forEach(s => s.style.transform = '');
    });
  });
}

// ── 6. Scroll Reveal Observer ─────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const parent = entry.target.parentElement;
      const siblings = Array.from(parent ? parent.querySelectorAll('.reveal:not(.visible)') : []);
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, Math.max(0, idx * 80));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── 7. 3D Card Tilt Effect for Project Cards ─
document.querySelectorAll('.proj-card, .stat-block, .ach-card, .c-link-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  });
});

// ── 8. Terminal Typewriter ───────────────────
const termLines = [
  { type: 'cmd', text: 'load_model(', arg: "'stock_predictor'", tail: ')' },
  { type: 'kv', key: 'status', val: 'ready' },
  { type: 'kv', key: 'accuracy', val: '90.07%' },
  { type: 'kv', key: 'algorithm', val: 'neural_network' },
  { type: 'cmd', text: 'load_model(', arg: "'cv_suite'", tail: ')' },
  { type: 'kv', key: 'detection', val: '85–90%' },
  { type: 'kv', key: 'fps', val: '20+' },
  { type: 'cmd', text: 'get_profile()', arg: '', tail: '' },
  { type: 'kv', key: 'name', val: '"Ayyappan A"' },
  { type: 'kv', key: 'status', val: '"open_to_opportunities"' },
  { type: 'kv', key: 'grad_year', val: '2027' },
];

const termBody = document.getElementById('termBody');
let lineIdx = 0;

function buildLine(l) {
  const div = document.createElement('div');
  div.className = 't-line';
  if (l.type === 'cmd') {
    div.innerHTML =
      `<span class="t-prompt">❯</span> ` +
      `<span class="t-key">${l.text}</span>` +
      (l.arg ? `<span class="t-str">${l.arg}</span>` : '') +
      `${l.tail}`;
  } else {
    div.innerHTML =
      `  <span class="t-key">${l.key}</span>` +
      `<span style="color:var(--muted)"> = </span>` +
      `<span class="t-val">${l.val}</span>`;
  }
  return div;
}

function typeLine() {
  if (!termBody) return;
  if (lineIdx >= termLines.length) {
    const end = document.createElement('div');
    end.className = 't-line';
    end.innerHTML = `<span class="t-prompt">❯</span> <span class="t-caret"></span>`;
    termBody.appendChild(end);
    return;
  }
  termBody.appendChild(buildLine(termLines[lineIdx]));
  lineIdx++;
  setTimeout(typeLine, lineIdx % 3 === 0 ? 450 : 250);
}

if (termBody) {
  setTimeout(typeLine, 600);
}

// ── 9. Active Nav Link Observer ──────────────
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

// ── 10. Copy Email Action ────────────────────
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyBtnText = document.getElementById('copyBtnText');
if (copyEmailBtn && copyBtnText) {
  const emailStr = 'ayyappanarumugam2006@gmail.com';
  const copyIcon = copyEmailBtn.querySelector('.copy-icon');
  const checkIcon = copyEmailBtn.querySelector('.check-icon');

  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailStr);
      copyBtnText.textContent = 'Copied!';
      if (copyIcon) copyIcon.style.display = 'none';
      if (checkIcon) checkIcon.style.display = 'inline-block';
      copyEmailBtn.classList.add('copied');

      setTimeout(() => {
        copyBtnText.textContent = 'Copy';
        if (copyIcon) copyIcon.style.display = 'inline-block';
        if (checkIcon) checkIcon.style.display = 'none';
        copyEmailBtn.classList.remove('copied');
      }, 2500);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  });
}

// ── 11. Contact Form & Topic Selector ────────
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');
const messageTextarea = document.getElementById('message');
const charCount = document.getElementById('charCount');
const topicPills = document.querySelectorAll('.topic-pill');

let selectedTopic = 'Internship / Hiring';

topicPills.forEach(pill => {
  pill.addEventListener('click', () => {
    topicPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    selectedTopic = pill.dataset.topic;

    if (messageTextarea && (!messageTextarea.value || messageTextarea.value.startsWith("Topic:"))) {
      messageTextarea.placeholder = `Hi Ayyappan, I'd like to discuss [${selectedTopic}]...`;
    }
  });
});

if (messageTextarea && charCount) {
  messageTextarea.addEventListener('input', () => {
    const len = messageTextarea.value.length;
    charCount.textContent = `${len} / 2000`;
  });
}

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
    if (!name.trim()) { showError('name', 'nameError', 'Name is required.'); valid = false; }
    if (!email.trim()) { showError('email', 'emailError', 'Email is required.'); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('email', 'emailError', 'Enter a valid email address.'); valid = false; }
    if (!message.trim()) { showError('message', 'messageError', 'Message is required.'); valid = false; }
    else if (message.length > 2000) { showError('message', 'messageError', 'Max 2000 characters.'); valid = false; }
    return valid;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const rawMessage = document.getElementById('message').value;
    const message = `[Topic: ${selectedTopic}]\n\n${rawMessage}`;

    if (!validateForm(name, email, rawMessage)) return;

    submitBtn.disabled = true;
    submitBtn.classList.add('loading');

    try {
      const res = await fetch('https://formsubmit.co/ajax/ayyappanarumugam2006@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `📬 Portfolio Inquiry [${selectedTopic}] from ${name}`,
          _template: 'box',
          _captcha: 'false'
        }),
      });
      const data = await res.json();

      if (data.success === 'true' || data.success === true) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Message sent! I will respond within 24 hours.';
        form.reset();
        if (charCount) charCount.textContent = '0 / 2000';
      } else {
        throw new Error('Something went wrong. Please try again.');
      }
    } catch (err) {
      formStatus.className = 'form-status error';
      formStatus.textContent = '✕ ' + (err.message || 'Could not send message. Please email directly.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove('loading');
    }
  });
}

// ── 12. Theme Toggle Switch ──────────────────
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}
