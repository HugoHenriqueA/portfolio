// 1. Alternância de Tema (Dark / Light) com localStorage
const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// 2. Fundo interativo (luz que acompanha o mouse no Hero)
const hero = document.getElementById('hero');
const spotlight = document.getElementById('spotlight');

hero.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  spotlight.style.setProperty('--mouse-x', `${x}%`);
  spotlight.style.setProperty('--mouse-y', `${y}%`);
});

// 3. Botão de copiar e-mail
const copyBtn = document.getElementById('copy-email');
const copyText = document.getElementById('copy-text');

copyBtn.addEventListener('click', () => {
  const email = copyBtn.getAttribute('data-email');
  navigator.clipboard.writeText(email).then(() => {
    copyBtn.classList.add('copied');
    copyText.textContent = 'E-mail copiado!';
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyText.textContent = 'Copiar e-mail';
    }, 2000);
  });
});

// 4. Rolagem suave personalizada + destaque visual na seção
function smoothScrollTo(targetEl, duration = 750) {
  const startY = window.scrollY;
  const targetY = targetEl.getBoundingClientRect().top + startY - 32;
  const distance = targetY - startY;
  let startTime = null;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function step(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    window.scrollTo(0, startY + distance * easeInOutCubic(progress));

    if (elapsed < duration) {
      requestAnimationFrame(step);
    } else {
      targetEl.classList.remove('section-highlight');
      void targetEl.offsetWidth;
      targetEl.classList.add('section-highlight');
    }
  }

  requestAnimationFrame(step);
}

document.querySelectorAll('.nav-links a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      smoothScrollTo(targetEl, 750);
    }
  });
});