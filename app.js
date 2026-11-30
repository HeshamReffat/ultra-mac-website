(() => {
  'use strict';
  // Public releases only. Change these values if the project moves repositories.
  const owner = 'HeshamReffat';
  const repository = 'ultra-mac';
  const releasesPage = `https://github.com/${owner}/${repository}/releases`;
  const api = `https://api.github.com/repos/${owner}/${repository}/releases/latest`;
  const button = document.getElementById('download-button');
  const info = document.getElementById('release-info');
  const checksum = document.getElementById('checksum-link');
  document.getElementById('year').textContent = new Date().getFullYear();

  async function loadRelease() {
    try {
      const response = await fetch(api, { headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error('Release unavailable');
      const release = await response.json();
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const diskImage = assets.find(asset => /\.dmg$/i.test(asset.name) && asset.state === 'uploaded');
      if (!diskImage || !isReleaseAsset(diskImage.browser_download_url)) throw new Error('No disk image');
      button.href = diskImage.browser_download_url;
      button.textContent = 'Download for macOS';
      const date = release.published_at ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(release.published_at)) : '';
      const size = Number.isFinite(diskImage.size) ? `${(diskImage.size / 1024 / 1024).toFixed(1)} MB` : '';
      info.textContent = [release.tag_name, date, size].filter(Boolean).join('  ·  ');
      const hashFile = assets.find(asset => /(?:sha256|checksums?)/i.test(asset.name) && asset.state === 'uploaded' && isReleaseAsset(asset.browser_download_url));
      if (hashFile) { checksum.href = hashFile.browser_download_url; checksum.hidden = false; }
    } catch {
      button.href = releasesPage;
      button.textContent = 'View releases';
      info.textContent = 'Latest release information is unavailable. Visit GitHub for downloads.';
    }
  }
  function isReleaseAsset(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && url.hostname === 'github.com' && url.pathname.startsWith(`/${owner}/${repository}/releases/download/`);
    } catch { return false; }
  }
  loadRelease();
})();
