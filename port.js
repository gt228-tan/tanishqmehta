
  
  const TAB_SECTIONS = {
    photos:   ['photos'],
    projects: ['projects'],
    about:    ['about'],
  };

  // These sections are always shown (not tab-gated)
  const ALWAYS_VISIBLE = ['certs', 'skills', 'contact'];

  function setVisibility(tabName) {
    // Hide all tab-gated sections first
    Object.keys(TAB_SECTIONS).forEach(t => {
      TAB_SECTIONS[t].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    });
    // Show active tab sections
    (TAB_SECTIONS[tabName] || []).forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove('hidden');
        el.style.animation = 'none';
        requestAnimationFrame(() => { el.style.animation = ''; });
      }
    });
    // Always visible sections
    ALWAYS_VISIBLE.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('hidden');
    });
  }

  function switchTab(el) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    const tabName = el.dataset.tab;
    setVisibility(tabName);
    document.getElementById('main').scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTabByName(tabName) {
    const tabEl = document.querySelector(`.tab[data-tab="${tabName}"]`);
    if (tabEl) switchTab(tabEl);
  }

  function openTab(tabName) {
    switchTabByName(tabName);
  }

  // ── Sidebar navigation ────────────────────────────────────────
  function sideNav(btn) {
    document.querySelectorAll('.side-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.target;
    // If target is a tab-gated section, switch tabs
    if (TAB_SECTIONS[target]) {
      switchTabByName(target);
    } else {
      // Ensure section is visible then scroll
      const el = document.getElementById(target);
      if (el) {
        el.classList.remove('hidden');
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      }
    }
  }

  // ── Smooth scroll to any section ─────────────────────────────
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('hidden');
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
  }

  // ── Init: show projects tab by default ────────────────────────
  setVisibility('projects');
