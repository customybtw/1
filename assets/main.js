const page = document.querySelector('.page');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.querySelector('.theme-toggle');
const yearSpan = document.getElementById('year');

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const storedTheme = localStorage.getItem('theme-preference');

const setTheme = (theme) => {
  page.setAttribute('data-theme', theme);
  localStorage.setItem('theme-preference', theme);
  themeToggle?.classList.toggle('is-dark', theme === 'dark');
};

const initTheme = () => {
  if (storedTheme) {
    setTheme(storedTheme);
  } else if (prefersDark.matches) {
    setTheme('dark');
  }
};

initTheme();

themeToggle?.addEventListener('click', () => {
  const current = page.getAttribute('data-theme');
  const nextTheme = current === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
});

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navMenu?.setAttribute('aria-expanded', String(!expanded));
  navMenu?.classList.toggle('is-open');
});

document.addEventListener('click', (event) => {
  if (!navToggle || !navMenu) return;
  if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;

  navToggle.setAttribute('aria-expanded', 'false');
  navMenu.setAttribute('aria-expanded', 'false');
  navMenu.classList.remove('is-open');
});

prefersDark.addEventListener('change', (event) => {
  const stored = localStorage.getItem('theme-preference');
  if (stored) return;
  setTheme(event.matches ? 'dark' : 'light');
});

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
  }
);

document.querySelectorAll('.glass-panel').forEach((panel) => {
  panel.classList.add('reveal-ready');
  observer.observe(panel);
});
