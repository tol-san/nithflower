const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? '×' : '☰';
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
nav.onclick = () => toggleMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});
const header = document.querySelector('header');
const sections = Array.from(nav.children, link => ({
  link,
  target: document.querySelector(link.hash)
}));
let activeLink = nav.querySelector('[aria-current]');
function setActiveLink() {
  const top = header.offsetHeight;
  const marker = top + (window.innerHeight - top) * 0.22;
  // The last section can be too short to reach the marker.
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let current = sections[0].link;
  for (const {link, target} of sections) {
    if (!atBottom && target.getBoundingClientRect().top > marker) break;
    current = link;
  }
  if (activeLink === current) return;
  activeLink?.removeAttribute('aria-current');
  current.setAttribute('aria-current', 'location');
  activeLink = current;
}
window.addEventListener('scroll', setActiveLink, {passive: true});
window.addEventListener('resize', setActiveLink);
window.addEventListener('pageshow', setActiveLink);
document.querySelector('.brand').onclick = () => toggleMenu(false);
setActiveLink();
for (const button of document.querySelectorAll('[data-preview]')) {
  const dialog = document.getElementById(button.dataset.preview);
  button.onclick = () => dialog.showModal();
  dialog.querySelector('.close').onclick = () => dialog.close();
}
const palettes = document.querySelectorAll('[data-photo]');
for (const button of palettes) {
  button.onclick = () => {
    document.querySelector('#flowers .floral').style.setProperty('--photo', 'url("../assets/' + button.dataset.photo + '")');
    for (const option of palettes) option.setAttribute('aria-pressed', option === button);
  };
}
palettes[0].click();
const quiz = document.querySelector('#math');
function question(a,b) {
  quiz.querySelector('.math').textContent = a + ' + ' + b + ' = ?';
  const choices = quiz.querySelector('.choices');
  const status = quiz.querySelector('p');
  status.textContent = '';
  choices.replaceChildren();
  const start = a + b - Math.floor(Math.random()*3);
  for (let n = start; n < start + 3; n++) {
    const option = document.createElement('button');
    option.textContent = n;
    option.onclick = () => {
      if (n !== a+b) {
        status.textContent = 'Try again!';
        return;
      }
      status.textContent = 'Correct! ' + a + ' + ' + b + ' = ' + n;
      const next = document.createElement('button');
      next.textContent = 'Next question →';
      next.onclick = () => question(1+Math.floor(Math.random()*9),1+Math.floor(Math.random()*9));
      choices.replaceChildren(next);
      next.focus();
    };
    choices.append(option);
  }
}
question(3,4);

// Leave headings visible by default, including when scripting is unavailable.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const entrances = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arriving');
      entrances.unobserve(entry.target);
    }
  });
  document.querySelectorAll('main h2').forEach(heading => entrances.observe(heading));
}
