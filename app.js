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
    const q = (search?.value || '').trim().toLowerCase();
    let shown = 0;
    for (const card of cards) {
      const categoryOk = active === 'all' || card.dataset.category === active;
      const text = `${card.dataset.search || ''} ${card.textContent || ''}`.toLowerCase();
      const searchOk = !q || text.includes(q);
      const visible = categoryOk && searchOk;
      card.hidden = !visible;
      if (visible) shown++;
    }
    if (empty) empty.hidden = shown !== 0;
    if (count) count.textContent = `${shown} ${shown === 1 ? 'guide' : 'guides'}`;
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
