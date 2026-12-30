// Képek nagyításban; script nélkül a kép egyszerű hivatkozásként nyílik meg.
const box = document.querySelector('.nagyito');
document.querySelectorAll('.kep').forEach((link) => link.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || !box.showModal) return;
  event.preventDefault();
  const small = link.querySelector('img'), big = box.querySelector('img');
  big.src = link.href; big.alt = small.alt; big.width = Math.round(small.getAttribute('width') / (small.getAttribute('width') == 1170 ? 3 : 2));
  box.querySelector('p').textContent = link.parentElement.querySelector('figcaption')?.textContent ?? '';
  box.showModal(); box.querySelector('div').scrollTop = 0;
}));
box.addEventListener('click', (event) => { if (event.target.tagName !== 'IMG') box.close(); });
// Az oldalsó tartalomjegyzék jelzi, melyik fejezet látszik.
const links = new Map([...document.querySelectorAll('aside a')].map((a) => [a.hash.slice(1), a]));
const spy = new IntersectionObserver((entries) => entries.forEach((e) => { if (!e.isIntersecting) return; links.forEach((a) => a.removeAttribute('aria-current')); links.get(e.target.id)?.setAttribute('aria-current', 'true'); }), { rootMargin: '-20% 0px -75% 0px' });
document.querySelectorAll('.fejezet[id]').forEach((s) => spy.observe(s));
