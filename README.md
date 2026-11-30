# Wedding card

A digital wedding invitation: a single static page (HTML, CSS and JavaScript, no build step).

## Change the details
Everything that changes from one wedding to another is in [`site/config.js`](site/config.js): names, date, venue,
programme, prayer, contacts and the Google Form link for RSVP. The pages are built from that file.

Other files in [`site/`](site/):
- `index.html`: the page skeleton, the opening curtains and the bottom tab bar. Its link-preview tags (title, description,
  image) are plain text there.
- `render.js`: builds the pages and the pop-ups from `config.js`.
- `card.js`: curtains, scroll animations, gold corners, slow scrolling and the music button.
- `app.css`: all the styling.
- Pictures, the cursive font (`fonts/`) and `share.png` (the picture shown when the link is shared).
- Music: add a file called `music.mp3` next to `index.html` and a round music button appears.

## Look at it on your computer
Open a terminal in `site/` and start any small web server, for example `npx serve` or `python -m http.server`, then
open the address it prints. (Opening `index.html` directly works for most things but not for the music check.)

## Publish
The workflow in `.github/workflows/pages.yml` publishes `site/` to GitHub Pages whenever `main` changes.
In the repo: Settings > Pages > Source: **GitHub Actions**. The address is
`https://<your-github-name>.github.io/<repo-name>/`.

