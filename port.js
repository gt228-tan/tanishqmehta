/* ── Smooth Scroll & Active Pill Highlighting ───────────────────── */

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    updateActivePill(id);
  }
}

function updateActivePill(targetId) {
  document.querySelectorAll('.nav-pill').forEach(pill => {
    pill.classList.remove('active');
    const onclickAttr = pill.getAttribute('onclick');
    if (onclickAttr && onclickAttr.includes(`'${targetId}'`)) {
      pill.classList.add('active');
    }
  });
}

/* Update active pill on scroll */
window.addEventListener('scroll', () => {
  const sections = ['hero', 'about', 'projects', 'skills', 'certs', 'contact'];
  const scrollPos = window.scrollY + 120;

  for (let i = sections.length - 1; i >= 0; i--) {
    const sec = document.getElementById(sections[i]);
    if (sec && sec.offsetTop <= scrollPos) {
      updateActivePill(sections[i]);
      break;
    }
  }
});
