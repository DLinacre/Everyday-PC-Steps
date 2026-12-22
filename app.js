(() => {
  const search = document.querySelector('#guide-search');
  const cards = [...document.querySelectorAll('.guide-card')];
  const filters = [...document.querySelectorAll('.filter')];
  const empty = document.querySelector('#empty-state');
  const emptyMessage = document.querySelector('#empty-message');
  const emptyAction = document.querySelector('#empty-action');
  const count = document.querySelector('#guide-count');
  const year = document.querySelector('#year');
  // Words people type in questions ("how do I free up space on my PC?") that say nothing about the topic.
  const fillerWords = new Set(('a an and are at be can do does for from get got have how i if in is it me much ' +
    'make my of on or so that the this to too what whats when which why with you your').split(' '));
  let active = 'all';
  if (year) year.textContent = String(new Date().getFullYear());

  // Lower-case words. Apostrophes are dropped ("what's" becomes "whats"); other punctuation separates words.
  const wordsIn = text => text.toLowerCase().replace(/['’]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
  const cardWords = cards.map(card => wordsIn(`${card.dataset.search || ''} ${card.textContent || ''}`));
  // A typed word matches the start of a word on the card: "stor" finds "storage", but "ai" does not
  // find "email". A final "s" is also tried without, so "files" finds "file".
  const hasWord = (words, typed) => {
    const forms = typed.length > 3 && typed.endsWith('s') ? [typed, typed.slice(0, -1)] : [typed];
    return words.some(word => forms.some(form => word.startsWith(form)));
  };

  function update() {
    const wanted = wordsIn(search?.value || '').filter(word => !fillerWords.has(word));
    let shown = 0;
    let found = 0; // matches in any category
    cards.forEach((card, i) => {
      const searchOk = wanted.every(word => hasWord(cardWords[i], word));
      const visible = searchOk && (active === 'all' || card.dataset.category === active);
      card.hidden = !visible;
      if (searchOk) found++;
      if (visible) shown++;
    });
    if (empty) {
      empty.hidden = shown !== 0;
      if (shown === 0 && emptyMessage && emptyAction) {
        // Say so when the matches are only hidden by the chosen category.
        const filtered = active !== 'all' && found > 0;
        emptyMessage.textContent = filtered
          ? `No matches in this category, but ${found} ${found === 1 ? 'guide matches' : 'guides match'} elsewhere.`
          : 'No guides match that search. Try different or fewer words.';
        emptyAction.textContent = filtered ? 'Search all guides' : 'Show all guides';
        emptyAction.dataset.clear = filtered ? '' : 'yes';
      }
    }
    const label = `${shown} ${shown === 1 ? 'guide' : 'guides'}`;
    // Only write on change, so the live region does not announce anything on page load.
    if (count && count.textContent !== label) count.textContent = label;
  }

  function choose(category) {
    active = category;
    filters.forEach(button => {
      const selected = button.dataset.filter === category;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    update();
  }

  search?.addEventListener('input', update);
  search?.addEventListener('keydown', event => {
    if (event.key === 'Escape') { search.value = ''; update(); }
  });
  filters.forEach(button => button.addEventListener('click', () => choose(button.dataset.filter || 'all')));
  emptyAction?.addEventListener('click', () => {
    if (emptyAction.dataset.clear && search) search.value = '';
    choose('all');
    // The button disappears, so move focus somewhere predictable.
    filters.find(button => button.dataset.filter === 'all')?.focus();
  });
  update();
})();
