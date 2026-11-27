/* ================================================================
   SANKET SAWANT — PORTFOLIO SCRIPTS
   ================================================================ */

/* ── THEME ─────────────────────────────────────────────────────── */
const themeBtn  = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');
const body      = document.body;

function applyTheme(theme) {
  body.classList.remove('light-theme', 'dark-theme');
  body.classList.add(theme + '-theme');
  themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  try { localStorage.setItem('theme', theme); } catch { /* Storage may be blocked. */ }
}

let savedTheme = 'light';
try { savedTheme = localStorage.getItem('theme') || 'light'; } catch {}
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
document.getElementById('copyright-year').textContent = new Date().getFullYear();

themeBtn.addEventListener('click', () => {
  applyTheme(body.classList.contains('dark-theme') ? 'light' : 'dark');
});

/* ── NAVBAR: scroll + mobile menu ──────────────────────────────── */
const navbar  = document.getElementById('navbar');
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  document.getElementById('back-to-top').hidden = window.scrollY < 400;
}, { passive: true });

menuBtn.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  document.getElementById('menu-icon').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});

// Close mobile menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.getElementById('menu-icon').className = 'fa-solid fa-bars';
  });
});

/* ── ACTIVE NAV HIGHLIGHT ──────────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ── SCROLL REVEAL ─────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target); // animate once
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ── TYPING EFFECT ─────────────────────────────────────────────── */
const typingEl = document.getElementById('typing-text');
const roles = [
  'Full Stack Developer',
  'MERN Stack Developer',
  'AI & ML Engineer',
  'Software Developer',
  'Python Developer',
];
let rIdx = 0, cIdx = 0, deleting = false;

function typeEffect() {
  const current = roles[rIdx];
  typingEl.textContent = deleting
    ? current.slice(0, --cIdx)
    : current.slice(0, ++cIdx);

  if (!deleting && cIdx === current.length) {
    deleting = true;
    return setTimeout(typeEffect, 2200);
  }
  if (deleting && cIdx === 0) {
    deleting = false;
    rIdx = (rIdx + 1) % roles.length;
  }
  setTimeout(typeEffect, deleting ? 45 : 95);
}
typeEffect();

/* ── COUNTER ANIMATION ─────────────────────────────────────────── */
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1600;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ── PROJECT FILTERS ───────────────────────────────────────────── */
const filterBtns   = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const categories = card.dataset.category || '';
      const visible = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !visible);
    });
  });
});

/* ── CERTIFICATE VIEWER ────────────────────────────────────────── */
const certData = {
  oracle: {
    title: 'Oracle University Certificates',
    certs: [
      {
        name:  'Oracle AI Foundations Associate',
        desc:  'Oracle Certified AI Foundations Associate. Issued 2025.',
        date:  '2025',
        image: 'data/certificates/oracle1.png'
      },
      {
        name:  'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
        desc:  'OCI Generative AI Professional certification. Valid until September 30, 2027.',
        date:  'Sep 2025',
        image: 'data/certificates/oracle2.png'
      },
      {
        name:  'Oracle AI Vector Search Certified Professional',
        desc:  'Oracle Certified Professional in AI Vector Search technology. Valid until October 31, 2027.',
        date:  'Oct 2025',
        image: 'data/certificates/oracle3.png'
      },
      {
        name:  'Oracle Cloud Data Science Associate',
        desc:  'Data Science certification. Preview not available.',
        date:  '2025',
        image: null
      },
    ]
  },
  infosys: {
    title: 'Infosys Springboard Certificates',
    certs: [
      {
        name:  'Introduction to Artificial Intelligence',
        desc:  'Course completion certificate. Issued August 2023.',
        date:  'Aug 2023',
        image: 'data/certificates/infosys1.png'
      },
      {
        name:  'Introduction to Data Science',
        desc:  'Course completion certificate. Issued August 2023.',
        date:  'Aug 2023',
        image: 'data/certificates/infosys2.png'
      },
      {
        name:  'Deep Learning Coursework',
        desc:  'Course completion certificate for Deep Learning. Issued August 2023.',
        date:  'Aug 2023',
        image: 'data/certificates/infosys3.png'
      },
    ]
  },
  mongodb: {
    title: 'MongoDB University Certificates',
    certs: [
      {
        name:  'MongoDB CRUD Operations',
        desc:  'Proof of completion for MongoDB CRUD Operations. Completed August 07, 2025.',
        date:  'Aug 2025',
        image: 'data/certificates/mongodb1.png'
      },
      {
        name:  'MongoDB Aggregation',
        desc:  'Proof of completion for MongoDB Aggregation course. Completed August 07, 2025.',
        date:  'Aug 2025',
        image: 'data/certificates/mongodb2.png'
      },
      {
        name:  'MongoDB Indexes',
        desc:  'Proof of completion for MongoDB Indexes course. Completed August 07, 2025.',
        date:  'Aug 2025',
        image: 'data/certificates/mongodb3.png'
      },
    ]
  }
};

const certPanel      = document.getElementById('cert-panel');
const certPanelTitle = document.getElementById('cert-panel-title');
const certPanelGrid  = document.getElementById('cert-panel-grid');
const closeCertPanel = document.getElementById('close-cert-panel');

let openProvider = null;

document.querySelectorAll('.cert-provider-card').forEach(card => {
  card.addEventListener('click', () => {
    const provider = card.dataset.provider;

    // Toggle off if already open
    if (openProvider === provider) {
      certPanel.hidden = true;
      card.setAttribute('aria-expanded', 'false');
      openProvider = null;
      return;
    }

    // Close previous
    document.querySelectorAll('.cert-provider-card').forEach(c => c.setAttribute('aria-expanded', 'false'));
    openProvider = provider;
    card.setAttribute('aria-expanded', 'true');

    const data = certData[provider];
    certPanelTitle.textContent = data.title;
    certPanelGrid.innerHTML = data.certs.map(c => `
      <div class="cert-item">
        ${c.image ? `<a href="${c.image}" target="_blank" rel="noopener"><img src="${c.image}" alt="${c.name}" loading="lazy" /></a>` : '<p class="certificate-unavailable">Certificate preview unavailable</p>'}
        <div class="cert-item-body">
          <h4>${c.name}</h4>
          <p>${c.desc}</p>
        </div>
      </div>
    `).join('');

    certPanel.hidden = false;
    setTimeout(() => certPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  });
});

closeCertPanel.addEventListener('click', () => {
  certPanel.hidden = true;
  document.querySelectorAll('.cert-provider-card').forEach(c => c.setAttribute('aria-expanded', 'false'));
  openProvider = null;
});

/* ── CONTACT FORM ──────────────────────────────────────────────── */
const contactForm   = document.getElementById('contact-form');
const submitBtn     = document.getElementById('submit-btn');
const formSuccess   = document.getElementById('form-success');
const formError     = document.getElementById('form-error');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!contactForm.reportValidity()) return;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';
  formSuccess.hidden = true;
  formError.hidden   = true;

  try {
    const res = await fetch(contactForm.action, {
      method:  'POST',
      body:    new FormData(contactForm),
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      formSuccess.hidden = false;
      contactForm.reset();
    } else {
      formError.hidden = false;
    }
  } catch {
    formError.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
  }
});

/* ── BACK TO TOP ───────────────────────────────────────────────── */
document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── KEYBOARD NAVIGATION: close mobile menu on Escape ─────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.getElementById('menu-icon').className = 'fa-solid fa-bars';
  }
});
