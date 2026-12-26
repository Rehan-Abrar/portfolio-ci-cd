// Small enhancement layer for the portfolio.
// All content lives in index.html so build tests can inspect it without JS.

const navLinks = document.querySelectorAll('nav a[href^="#"]');

for (const link of navLinks) {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

const year = new Date().getFullYear();
const footer = document.querySelector('footer p');
if (footer) {
  footer.setAttribute('data-year', String(year));
}
