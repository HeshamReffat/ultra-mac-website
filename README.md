# Ultra Mac website

A static, local-first landing page for Ultra Mac. No installation or build step is needed.

## Preview

Open `index.html` in a browser, or serve this folder locally:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000. The site is not published by this project.

## Downloads

`app.js` reads public releases from `HeshamReffat/ultra-mac-website` and links directly to the uploaded DMG. It prefers a published stable build and labels the download as a prerelease when only a prerelease build is available. If no DMG is available or the API request fails, the page links to GitHub Releases. The private app repository publishes the DMG and release notes through GitHub Actions.

## Contact

For questions, feedback, or issues, email [heshamreffat60@gmail.com](mailto:heshamreffat60@gmail.com).

## Publishing

Any static web host can serve these files, including GitHub Pages. Check that the repository and downloadable release are public first. Deployment and custom-domain setup are separate from local preview. The current app release documentation describes its ad hoc signing and lack of notarization; update the installation note when that changes.
