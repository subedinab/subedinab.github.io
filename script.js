// Navigation remains available if JavaScript is disabled.
document.documentElement.classList.add('js');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');

if (navToggle && siteNav) {
  const setOpen = (open) => {
    siteNav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  navToggle.addEventListener('click', () => {
    setOpen(navToggle.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      navToggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) setOpen(false);
  });
  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  window.matchMedia('(max-width: 760px)').addEventListener('change', () => setOpen(false));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Copy button for BibTeX entries.
if (navigator.clipboard) {
  document.querySelectorAll('.bibtex pre').forEach((pre) => {
    const body = document.createElement('div');
    body.className = 'bibtex-body';
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'bibtex-copy';
    copy.textContent = 'Copy';
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
        copy.textContent = 'Copied';
      } catch {
        copy.textContent = 'Copy failed';
      }
      setTimeout(() => { copy.textContent = 'Copy'; }, 1500);
    });
    pre.replaceWith(body);
    body.append(pre, copy);
  });
}
