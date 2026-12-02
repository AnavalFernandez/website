# anavalfernandez.com

Portfolio website of Ana Valeria Fernández y Rojas — plain HTML/CSS/JS, no build step.
Hosted on Cloudflare Pages; full-length videos are served from Cloudflare R2 (`video.anavalfernandez.com`).

## Editing projects
All projects live in `assets/js/projects.js` (order = order on the home page).
For a new project add:
- the full video to the R2 bucket `videos-anaval` as `<file>.mp4`
- a 5-second muted preview at `assets/previews/<file>.mp4`
- a cover image at `assets/posters/<file>.jpg`
- an entry in `assets/js/projects.js`

## Images
- Home background photo: see the comment in `index.html` (`--hero-image`).
- Bio portrait: see the comment in `bio/index.html`.

Every push to `main` is published automatically by Cloudflare Pages.
