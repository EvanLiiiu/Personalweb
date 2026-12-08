# Evan — Personal Website

Static site on GitHub Pages: `https://evanliiiu.github.io/Personalweb/`

- `index.html` — the site (Personal · Quirks · Photos · Engi Projects)
- `content.json` — all text, images, videos and links (the site reads this)
- `admin/` — content admin panel: `https://evanliiiu.github.io/Personalweb/admin/`
- `assets/uploads/` — files uploaded from the admin panel

## Using the admin panel
1. Create a fine-grained GitHub token: Settings → Developer settings → Personal access tokens → Fine-grained → only this repository → Contents: Read and write.
2. Open `/admin/`, paste the token, Connect.
3. Edit, upload images/videos, add links → **Publish**. The site updates in about a minute.

Text tips: a blank line starts a new paragraph; `[label](https://url)` makes a link.
Videos: mp4 under 50 MB can be uploaded; longer videos → YouTube / Bilibili / Vimeo link.

## Enable GitHub Pages
Settings → Pages → Deploy from a branch → `main` / root.
