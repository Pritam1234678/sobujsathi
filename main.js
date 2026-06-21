// ═══════════════════════════════════════
//   GREEN CHEMISTRY & POLYMER CHEMISTRY
//   Main JavaScript
// ═══════════════════════════════════════

(function () {
  'use strict';

  /* ── State ── */
  const state = {
    activeSection: 's1',
    searchQuery: '',
  };

  /* ── DOM refs ── */
  const navTabs   = document.querySelectorAll('.nav-tab');
  const sections  = document.querySelectorAll('.section');
  const searchInp = document.getElementById('searchInp');
  const searchClr = document.getElementById('searchClr');

  /* ═══════════════════════════
     SECTION SWITCHING
  ═══════════════════════════ */
  function switchSection(id) {
    state.activeSection = id;
    sections.forEach(s => s.classList.toggle('active', s.id === id));
    navTabs.forEach(b => b.classList.toggle('active', b.dataset.section === id));
    // Reset search when switching
    clearSearch();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => switchSection(tab.dataset.section));
  });

  // Keyboard ← → to navigate sections
  const sectionOrder = ['s1', 's2'];
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    const cur = sectionOrder.indexOf(state.activeSection);
    if (e.key === 'ArrowRight' && cur < sectionOrder.length - 1) switchSection(sectionOrder[cur + 1]);
    if (e.key === 'ArrowLeft'  && cur > 0)                      switchSection(sectionOrder[cur - 1]);
  });

  /* ═══════════════════════════
     ACCORDION
  ═══════════════════════════ */
  document.querySelectorAll('.qa-item').forEach(item => {
    const trigger = item.querySelector('.qa-trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all in same section
      item.closest('.section').querySelectorAll('.qa-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ═══════════════════════════
     SEARCH
  ═══════════════════════════ */
  function doSearch(q) {
    state.searchQuery = q.trim().toLowerCase();
    const activeSection = document.querySelector('.section.active');
    const items = activeSection.querySelectorAll('.qa-item');
    let visible = 0;

    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      const match = !state.searchQuery || text.includes(state.searchQuery);
      item.classList.toggle('hidden', !match);
      if (match) visible++;
    });

    const noResults = activeSection.querySelector('.no-results');
    if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';

    searchClr.classList.toggle('vis', state.searchQuery.length > 0);
  }

  function clearSearch() {
    if (searchInp) {
      searchInp.value = '';
      doSearch('');
    }
  }

  if (searchInp) {
    searchInp.addEventListener('input', e => doSearch(e.target.value));
  }
  if (searchClr) {
    searchClr.addEventListener('click', () => {
      searchInp.value = '';
      doSearch('');
      searchInp.focus();
    });
  }

  /* ═══════════════════════════
     OPEN FIRST ITEM BY DEFAULT
  ═══════════════════════════ */
  document.querySelectorAll('.section').forEach(sec => {
    const first = sec.querySelector('.qa-item');
    if (first) first.classList.add('open');
  });

  /* ═══════════════════════════
     INIT
  ═══════════════════════════ */
  switchSection('s1');

})();
