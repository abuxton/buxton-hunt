# buxton-hunt

GitHub Pages website for buxton-hunt.co.uk.

## Project layout

- `/index.html` - main page shell and embedded offline fallback data
- `/assets/site.css` - theme and responsive layout
- `/assets/site.js` - jQuery rendering and hash-based page switching
- `/assets/jquery-3.6.1.min.js` - local jQuery copy for GitHub Pages and offline use
- `/data/site.json` - live content for hosted and locally served development
- `/CNAME` - custom GitHub Pages domain mapping

## Local offline development

You can work on the site without any cloud tooling or package installation.

### Quick preview

- Open `/home/runner/work/buxton-hunt/buxton-hunt/index.html` directly in a browser for a self-contained offline preview.
- This mode uses the embedded JSON fallback in `index.html`.

### Live JSON editing

If you want changes in `data/site.json` to load directly while you develop locally, serve the repository root with any static server, for example:

```bash
cd /home/runner/work/buxton-hunt/buxton-hunt
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## GitHub Pages deployment

The repository is set up as a plain static site that can be published from the repository root on GitHub Pages. Once Pages is enabled for the default branch, the site will serve the custom domain from `CNAME`.
