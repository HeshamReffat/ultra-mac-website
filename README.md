# Ultra Mac website

A static, local-first landing page for Ultra Mac. No installation or build step is needed.

## Preview

Open `index.html` in a browser, or serve this folder locally:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000. The site is not published by this project.

## Downloads

`app.js` reads the latest **published, non-prerelease** release from `HeshamReffat/ultra-mac` via GitHub's public API, finds an uploaded `.dmg` asset, and displays its version, release date, and size. It links an uploaded checksum asset when available. If the repository or release is private, there is no published release or DMG, or the API is unavailable or rate limited, the page links to the releases page instead. Do not put GitHub tokens in this static site. To use another repository, update `owner`, `repository`, and the corresponding links in `index.html`.

## Contact

The contact section currently links to GitHub Issues and the project. Replace or supplement those links with a support email when available.

## Publishing

Any static web host can serve these files, including GitHub Pages. Check that the repository and downloadable release are public first. Deployment and custom-domain setup are separate from local preview. The current app release documentation describes its ad hoc signing and lack of notarization; update the installation note when that changes.
