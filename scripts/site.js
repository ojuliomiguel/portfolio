document.addEventListener('DOMContentLoaded', () => {
  const en = document.documentElement.lang === 'en';
  const themeLabel = en ? 'Toggle theme' : 'Alternar tema';
  document.body.insertAdjacentHTML('afterbegin',
    `<button id="btn--theme-toggle" aria-label="${themeLabel}" title="${themeLabel}">
      <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
    </button>`);
  document.body.insertAdjacentHTML('beforeend',
    `<a id="btn--to-top" href="#" aria-label="${en ? 'Back to top' : 'Voltar ao topo'}">↑</a>`);

  document.getElementById('btn--theme-toggle').addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  const toTop = document.getElementById('btn--to-top');
  window.addEventListener('scroll',
    () => toTop.classList.toggle('visible', window.scrollY > 300),
    { passive: true });

  // Suggest the other language when the browser's doesn't match the page (no redirect, so search indexing is unaffected).
  // Any explicit choice (switch, hint link, close) silences it for good.
  const langSwitch = document.getElementById('btn--lang');
  const silence = () => localStorage.setItem('langHint', 'off');
  langSwitch.addEventListener('click', silence);
  const wantsPt = navigator.languages.some(l => l.toLowerCase().startsWith('pt'));
  if (en === wantsPt && localStorage.getItem('langHint') !== 'off') {
    const [question, action, close] = en
      ? ['Prefere português?', 'Ler esta página em português →', 'Fechar']
      : ['Prefer English?', 'Read this page in English →', 'Dismiss'];
    document.body.insertAdjacentHTML('beforeend',
      `<div id="lang-hint" lang="${en ? 'pt-BR' : 'en'}">
        <span>${question} <a href="${langSwitch.getAttribute('href')}">${action}</a></span>
        <button aria-label="${close}" title="${close}">×</button>
      </div>`);
    const hint = document.getElementById('lang-hint');
    hint.querySelector('a').addEventListener('click', silence);
    hint.querySelector('button').addEventListener('click', () => { silence(); hint.remove(); });
  }
});
