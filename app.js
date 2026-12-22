(() => {
  const search = document.querySelector('#guide-search');
  const cards = [...document.querySelectorAll('.guide-card')];
  const filters = [...document.querySelectorAll('.filter')];
  const empty = document.querySelector('#empty-state');
  const count = document.querySelector('#guide-count');
  const year = document.querySelector('#year');
  let active = 'all';
  if (year) year.textContent = String(new Date().getFullYear());
  function update() {
    // Every typed word must appear somewhere, in any order ("windows storage", "install ai").
    const words = (search?.value || '').toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const categoryOk = active === 'all' || card.dataset.category === active;
      const text = `${card.dataset.search || ''} ${card.textContent || ''}`.toLowerCase();
      const searchOk = words.every(word => text.includes(word));
      const visible = categoryOk && searchOk;
      card.hidden = !visible;
      if (visible) shown++;
    }
    if (empty) empty.hidden = shown !== 0;
    const label = `${shown} ${shown === 1 ? 'guide' : 'guides'}`;
    // Only write on change, so the live region does not announce anything on page load.
    if (count && count.textContent !== label) count.textContent = label;
  }
  search?.addEventListener('input', update);
  filters.forEach(button => button.addEventListener('click', () => {
    active = button.dataset.filter || 'all';
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    update();
  }));
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) {
      event.preventDefault(); search?.focus();
    }
    if (event.key === 'Escape' && document.activeElement === search) {
      search.value = ''; update(); search.blur();
    }
  });
  update();
})();
