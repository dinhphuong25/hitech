/**
 * Hi Tech — Minimalist Coming Soon Logic
 */

(function () {
  'use strict';

  const copy = {
    vi: {
      title: 'Coming soon.',
      subtitle: 'Hệ sinh thái số cho giải trí, học tập và tiện ích trực tuyến.',
      launchNote: 'Website chính thức sẽ được ra mắt trong thời gian tới.',
      moreProjects: 'Và các dự án khác đang được phát triển',
      creditLine1: '© 2026 Hi Tech. All rights reserved.',
      creditPrefix: 'Thành lập và phát triển bởi '
    },
    en: {
      title: 'Coming soon.',
      subtitle: 'A digital ecosystem for entertainment, learning, and everyday web utilities.',
      launchNote: 'The official website will be launching soon.',
      moreProjects: 'And more projects currently in development',
      creditLine1: '© 2026 Hi Tech. All rights reserved.',
      creditPrefix: 'Founded and developed by '
    }
  };

  let currentLang = localStorage.getItem('hta_zen_lang') || 'vi';

  const langBtns = document.querySelectorAll('[data-lang]');
  const titleEl = document.getElementById('popup-title');
  const subtitleEl = document.getElementById('popup-subtitle');
  const launchNoteEl = document.getElementById('popup-launch-note');
  const moreProjectsEl = document.getElementById('more-projects-text');
  const creditLine1El = document.getElementById('credit-line-1');
  const creditPrefixEl = document.getElementById('credit-prefix');

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('hta_zen_lang', lang);
    document.documentElement.setAttribute('lang', lang);

    const t = copy[lang];
    langBtns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    if (titleEl) titleEl.textContent = t.title;
    if (subtitleEl) subtitleEl.textContent = t.subtitle;
    if (launchNoteEl) launchNoteEl.textContent = t.launchNote;
    if (moreProjectsEl) moreProjectsEl.textContent = t.moreProjects;
    if (creditLine1El) creditLine1El.textContent = t.creditLine1;
    if (creditPrefixEl) creditPrefixEl.textContent = t.creditPrefix;
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const l = btn.getAttribute('data-lang');
      if (l === 'vi' || l === 'en') setLang(l);
    });
  });

  setLang(currentLang);
})();
