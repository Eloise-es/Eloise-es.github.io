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

1. Put two versions of the image in `images/art/`: a large one (about 2000px on the long side)
   and a small one ending in `-small` (about 900px), e.g. `hunter.jpg` and `hunter-small.jpg`.
2. In `art/index.html`, copy one `<li> … </li>` block.
3. Change the file names (they appear three times), the description, title, medium and year.
   Set `data-tags` to the filters it belongs under, separated by spaces:
   `sketchbook`, `canvas`, `postcards`, `collage`, `watercolour`, `other`. Newest pieces go at the top.
4. Optional: if a photo shows several cards, the zoomed-in tile can show just one. Save a
   portrait close-up of one card as `name-crop.jpg` and use it for the first image
   (`class="crop"`) instead of `name-small.jpg`. Hovering still shows the whole photo.

The first piece in the list shows first.

## Code projects

The small apps in `code/` are my original, handmade code from 2022, left as they were.
The only change is a slim bar on top linking back to the site (`code/shared/app-bar.js`).

## Preview locally

```
python3 -m http.server
```

Then open http://localhost:8000.
