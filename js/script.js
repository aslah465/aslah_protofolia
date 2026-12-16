document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const menu = document.getElementById('navMenu');
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
  }));
  const progress = document.getElementById('progress');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
  }, { passive: true });
  const phrases = ['BCA STUDENT', 'FUTURE IT PROFESSIONAL', 'ALWAYS LEARNING'];
  const role = document.getElementById('roleText');
  let p = 0, c = phrases[0].length, deleting = true;
  function type() {
    if (deleting) { c--; role.textContent = phrases[p].slice(0, c); if (c <= 0) { deleting = false; p = (p + 1) % phrases.length; } }
    else { c++; role.textContent = phrases[p].slice(0, c); if (c >= phrases[p].length) { deleting = true; setTimeout(type, 1300); return; } }
    setTimeout(type, deleting ? 55 : 85);
  }
  setTimeout(type, 1700);
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('show'); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.section-tag, .section-head, .skill, .project, .timeline article, .about-text, .about h2, .contact-grid').forEach(el => {
    el.classList.add('reveal'); observer.observe(el);
  });
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) { status.textContent = 'Please complete all fields with a valid email.'; return; }
    status.textContent = 'Looks good! This demo does not send messages. Add a form service or backend to receive submissions.';
    form.reset();
  });
  document.getElementById('year').textContent = new Date().getFullYear();
});