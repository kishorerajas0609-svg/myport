
const navTargets = {
  'Home'       : '.hero',
  'About'      : '.about',
  'Hackanthon' : '.hackathon-grid',
  'Work'       : '.page:nth-of-type(4)', 
  'Contact'    : '.contactme',
};

document.querySelectorAll('.right span').forEach(span => {
  span.style.cursor = 'pointer';
  span.addEventListener('click', () => {
    const selector = navTargets[span.textContent.trim()];
    const target   = selector ? document.querySelector(selector) : null;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const taglineEl   = document.querySelector('.tagline');
const fullText    = taglineEl ? taglineEl.textContent.trim() : '';
let   charIndex   = 0;
let   typingDone  = false;

if (taglineEl) {
  taglineEl.textContent = '';
  taglineEl.style.borderRight = '2px solid #00f6ff';  

  function typeChar() {
    if (charIndex < fullText.length) {
      taglineEl.textContent += fullText[charIndex];
      charIndex++;
      setTimeout(typeChar, 60);
    } else {
      typingDone = true;
      setTimeout(() => {
        taglineEl.style.borderRight = 'none';
      }, 1500);
    }
  }

  setTimeout(typeChar, 400);
}

const revealStyle = document.createElement('style');
revealStyle.textContent = `
  .reveal {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .reveal-child {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  .reveal-child.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(revealStyle);
const revealSelectors = [
  '.about',
  '.skills',
  '.page:nth-of-type(5)',
  '.page:nth-of-type(4)',
  '.contactme',
];
revealSelectors.forEach(sel => {
  const el = document.querySelector(sel);
  if (el) el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.reveal-child').forEach((child, i) => {
        setTimeout(() => child.classList.add('visible'), i * 80);
      });
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.querySelectorAll('.fill').forEach(fill => {
  fill._targetWidth = fill.style.width;  
  fill.style.width  = '0%';
  fill.style.transition = 'width 1s ease';
});

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.fill').forEach((fill, i) => {
        setTimeout(() => {
          fill.style.width = fill._targetWidth;
        }, i * 80);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) barObserver.observe(skillsSection);
const navStyle = document.createElement('style');
navStyle.textContent = `
  .right span {
    position: relative;
    padding-bottom: 3px;
    transition: color 0.3s;
  }
  .right span::after {
    content: '';
    position: absolute;
    left: 0; bottom: 0;
    width: 0; height: 2px;
    background: #00f6ff;
    border-radius: 2px;
    transition: width 0.3s ease;
  }
  .right span.active {
    color: #00f6ff;
  }
  .right span.active::after {
    width: 100%;
  }
`;
document.head.appendChild(navStyle);
const sectionNavMap = [
  { selector: '.hero',             label: 'Home'       },
  { selector: '.about',            label: 'About'      },
  { selector: '.page:nth-of-type(4)', label: 'Work'    },
  { selector: '.hackathon-grid', label: 'Hackanthon' },
  { selector: '.contactme',        label: 'Contact'    },
];
const navSpans = {};
document.querySelectorAll('.right span').forEach(span => {
  navSpans[span.textContent.trim()] = span;
});
function setActiveNav(label) {
  Object.values(navSpans).forEach(s => s.classList.remove('active'));
  if (navSpans[label]) navSpans[label].classList.add('active');
}
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const match = sectionNavMap.find(m => {
        const el = document.querySelector(m.selector);
        return el === entry.target;
      });
      if (match) setActiveNav(match.label);
    }
  });
}, { threshold: 0.4 });

sectionNavMap.forEach(({ selector }) => {
  const el = document.querySelector(selector);
  if (el) navObserver.observe(el);
});
const modeStyle = document.createElement('style');
modeStyle.textContent = `
  /* Toggle button */
  #mode-toggle {
    position: fixed;
    bottom: 28px;
    right: 28px;
    z-index: 9999;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.25);
    background: rgba(0,0,0,0.55);
    backdrop-filter: blur(8px);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.35rem;
    transition: transform 0.25s, background 0.3s, border-color 0.3s;
    box-shadow: 0 0 12px rgba(0,246,255,0.3);
  }
  #mode-toggle:hover {
    transform: scale(1.12) rotate(15deg);
  }

  /* Light-mode overrides */
  body.light-mode {
    background:
      linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px),
      radial-gradient(circle at left,  rgba(128,0,255,0.12), transparent 40%),
      radial-gradient(circle at right, rgba(0,200,255,0.12), transparent 40%),
      #f0f4ff;
    color: #0a0a1a;
  }
  body.light-mode .top {
    background: rgba(255,255,255,0.75);
    border-color: rgba(0,0,0,0.15);
  }
  body.light-mode .skill {
    background: #ffffff;
    border-color: rgba(0,0,0,0.15);
  }
  body.light-mode .about {
    border-color: rgba(0,0,0,0.2);
  }
  body.light-mode .hero h1 {
    background: linear-gradient(90deg, #0066cc, #00aaaa);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  body.light-mode #mode-toggle {
    background: rgba(255,255,255,0.8);
    border-color: rgba(0,0,0,0.2);
  }
  body.light-mode .fill {
    background: linear-gradient(90deg, #0088cc, #00aacc);
  }
`;
document.head.appendChild(modeStyle);
const toggleBtn = document.createElement('button');
toggleBtn.id = 'mode-toggle';
toggleBtn.textContent = '☀️';
toggleBtn.title = 'Toggle light / dark mode';
document.body.appendChild(toggleBtn);
const savedMode = localStorage.getItem('portfolio-mode');
if (savedMode === 'light') {
  document.body.classList.add('light-mode');
  toggleBtn.textContent = '🌙';
}
toggleBtn.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-mode');
  toggleBtn.textContent = isLight ? '🌙' : '☀️';
  localStorage.setItem('portfolio-mode', isLight ? 'light' : 'dark');
});
