# eloise.es

My personal site: art, code and a little about me. Plain HTML and CSS with no build step.
Push to GitHub and GitHub Pages publishes it.

## Pages

| Page  | File               |
|-------|--------------------|
| Home  | `index.html`       |
| Art   | `art/index.html`   |
| Code  | `code/index.html`  |
| About | `about/index.html` |

Styles for every page are in `css/site.css`. The colours are at the top of that file.

## Adding a piece of art

1. Put the image in `images/art/`. About 2000px on the long side is plenty.
2. In `art/index.html`, copy one `<li> … </li>` block.
3. Change the file name (it appears three times), the title, the medium and the year.

The first piece in the list shows first.

## Code projects

The small apps in `code/` are my original, handmade code from 2022, left as they were.
The only change is a slim bar on top linking back to the site (`code/shared/app-bar.js`).

## Preview locally

```
python3 -m http.server
```

Then open http://localhost:8000.
