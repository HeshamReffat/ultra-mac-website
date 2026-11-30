(() => {
  'use strict';
  // Public releases only. Change these values if the project moves repositories.
  const owner = 'HeshamReffat';
  const repository = 'ultra-mac-website';
  const releasesPage = `https://github.com/${owner}/${repository}/releases`;
  const api = `https://api.github.com/repos/${owner}/${repository}/releases`;
  const button = document.getElementById('download-button');
  const info = document.getElementById('release-info');
  const toggle = document.getElementById('language-switch');
  const year = document.getElementById('year');
  const root = document.documentElement;
  const description = document.querySelector('meta[name="description"]');
  const englishMetadata = { title: document.title, description: description.content };
  const text = Array.from(document.querySelectorAll('[data-ar]'), node => [node, node.textContent]);
  const labels = Array.from(document.querySelectorAll('[data-ar-label]'), node => [node, node.getAttribute('aria-label')]);
  const downloadCopy = {
    en: {
      releases: 'View releases',
      stable: 'Download for macOS',
      preview: 'Download prerelease for macOS',
      unavailable: 'Latest release information is unavailable. Visit GitHub for downloads.'
    },
    ar: {
      releases: 'عرض الإصدارات',
      stable: 'تنزيل لنظام macOS',
      preview: 'تنزيل الإصدار التجريبي لنظام macOS',
      unavailable: 'تعذّر الوصول إلى معلومات أحدث إصدار. انتقل إلى GitHub للتنزيل.'
    }
  };
  let language = 'en';
  let currentDownload;

  function renderDownload() {
    const copy = downloadCopy[language];
    if (!currentDownload) {
      button.href = releasesPage;
      button.textContent = copy.releases;
      info.textContent = currentDownload === null ? copy.unavailable : '';
      return;
    }
    const { release, diskImage } = currentDownload;
    button.href = diskImage.browser_download_url;
    button.textContent = release.prerelease ? copy.preview : copy.stable;
    const date = new Date(release.published_at ?? NaN);
    const parts = [
      release.tag_name,
      Number.isFinite(date.getTime()) && new Intl.DateTimeFormat(language, { dateStyle: 'medium' }).format(date),
      Number.isFinite(diskImage.size) && new Intl.NumberFormat(language, {
        style: 'unit', unit: 'megabyte', maximumFractionDigits: 1
      }).format(diskImage.size / 1024 / 1024)
    ].filter(Boolean);
    info.replaceChildren();
    for (const [index, part] of parts.entries()) {
      if (index) info.append(' · ');
      const value = document.createElement('bdi');
      value.textContent = part;
      info.append(value);
    }
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    const arabic = language === 'ar';
    root.lang = language;
    root.dir = arabic ? 'rtl' : 'ltr';
    document.title = arabic ? 'Ultra Mac — مساحة أكبر ليتنفّس جهازك' : englishMetadata.title;
    description.content = arabic
      ? 'مجموعة أدوات تساعدك على تنظيف جهاز Mac وتنظيمه وفحصه من مكان واحد.'
      : englishMetadata.description;
    for (const [node, english] of text) node.textContent = arabic ? node.dataset.ar : english;
    for (const [node, english] of labels) node.setAttribute('aria-label', arabic ? node.dataset.arLabel : english);
    toggle.textContent = arabic ? 'English' : 'العربية';
    toggle.lang = arabic ? 'en' : 'ar';
    toggle.dir = arabic ? 'ltr' : 'rtl';
    year.textContent = new Intl.NumberFormat(language, { useGrouping: false }).format(new Date().getFullYear());
    renderDownload();
  }

  let savedLanguage;
  try { savedLanguage = localStorage.getItem('ultra-mac-language'); } catch {}
  const requestedLanguage = new URLSearchParams(location.search).get('lang');
  setLanguage(['en', 'ar'].includes(requestedLanguage) ? requestedLanguage : savedLanguage === 'ar' ? 'ar' : 'en');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
    try { localStorage.setItem('ultra-mac-language', language); } catch {}
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', language);
      history.replaceState(history.state, '', url);
    }
  });

  async function loadRelease() {
    try {
      const response = await fetch(api, { headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error('Release unavailable');
      const releases = await response.json();
      const downloads = releases.filter(release => !release.draft).map(release => ({
        release,
        diskImage: release.assets.find(asset => /\.dmg$/i.test(asset.name)
          && asset.state === 'uploaded' && isReleaseAsset(asset.browser_download_url))
      })).filter(download => download.diskImage);
      const download = downloads.find(({ release }) => !release.prerelease) ?? downloads[0];
      if (!download) throw new Error('No disk image');
      currentDownload = download;
    } catch {
      currentDownload = null;
    }
    renderDownload();
  }
  function isReleaseAsset(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && url.hostname === 'github.com' && url.pathname.startsWith(`/${owner}/${repository}/releases/download/`);
    } catch { return false; }
  }
  loadRelease();
})();

(() => {
  if (!('IntersectionObserver' in window)) return;

  const ambient = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('motion-in-view', entry.isIntersecting);
    }
  });
  document.querySelectorAll('.hero-art, .feature, .download-card')
    .forEach(element => {
      element.classList.add('motion-observed');
      ambient.observe(element);
    });

  const reveals = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('motion-entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll(
    '.intro-heading > *, .feature, .philosophy-content > div:first-child, .principles > div, .download-content, .contact > *'
  ).forEach(element => reveals.observe(element));
})();
