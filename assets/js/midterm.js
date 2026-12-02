(() => {
  const data = window.AssemblyMidtermQuestions;
  if (!data) return;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const rank = { easy: 0, medium: 1, hard: 2 };

  function renderQuestion(question, index, type) {
    const isCorrection = type === 'correction';
    const prompt = isCorrection
      ? `<pre class="midterm-code" dir="ltr"><code>${escapeHTML(question.prompt)}</code></pre><p class="midterm-prompt midterm-correction-instruction">صحّح الخطأ.</p>`
      : `<p class="midterm-prompt">${escapeHTML(question.prompt)}</p>`;
    return `<article class="midterm-card">
      <header class="midterm-card-header">
        <span class="midterm-number" aria-label="السؤال ${index + 1}">${String(index + 1).padStart(2, '0')}</span>
        <h3 class="midterm-card-title">${escapeHTML(question.title)}</h3>
        <span class="midterm-level ${escapeHTML(question.difficulty)}">${escapeHTML(question.level)}</span>
      </header>
      <div class="midterm-card-body">
        ${prompt}
        <button type="button" class="midterm-reveal" aria-expanded="false" data-reveal-solution>
          <span aria-hidden="true">⌄</span><span>إظهار الحل</span>
        </button>
        <div class="midterm-solution" hidden>
          <strong class="midterm-solution-label">${isCorrection ? 'الكود بعد التصحيح' : 'حل مقترح'}</strong>
          <pre class="midterm-code" dir="ltr"><code>${escapeHTML(question.solution)}</code></pre>
          ${question.note ? `<p class="midterm-solution-note">${escapeHTML(question.note)}</p>` : ''}
        </div>
      </div>
    </article>`;
  }

  ['implementation', 'correction'].forEach((type) => {
    const questions = [...(data[type] || [])].sort((a, b) => rank[a.difficulty] - rank[b.difficulty]);
    const list = document.querySelector(`[data-question-list="${type}"]`);
    list.innerHTML = questions.map((question, index) => renderQuestion(question, index, type)).join('');
    document.querySelector(`[data-count-${type}]`).textContent = questions.length;
  });

  document.querySelectorAll('[data-reveal-solution]').forEach((button) => {
    button.addEventListener('click', () => {
      const solution = button.nextElementSibling;
      const opening = solution.hidden;
      solution.hidden = !opening;
      button.setAttribute('aria-expanded', String(opening));
      button.querySelector('span:last-child').textContent = opening ? 'إخفاء الحل' : 'إظهار الحل';
      button.querySelector('span:first-child').textContent = opening ? '⌃' : '⌄';
    });
  });

  const tabs = [...document.querySelectorAll('[data-midterm-tab]')];
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    const selected = tab.dataset.midtermTab;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll('[data-midterm-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.midtermPanel !== selected;
    });
  }));

  const themeButton = document.querySelector('[data-theme-toggle]');
  const themeIcon = themeButton.querySelector('[data-theme-icon]');
  function applyTheme(theme, save = false) {
    document.documentElement.dataset.theme = theme;
    themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    if (save) {
      try { localStorage.setItem('assembly-theme', theme); } catch { /* local storage can be unavailable */ }
    }
  }
  applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  themeButton.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light', true);
  });
})();
