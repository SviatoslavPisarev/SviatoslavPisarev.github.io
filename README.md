# Sviatoslav Pisarev · personal website

Source of **[sviatoslavpisarev.github.io](https://sviatoslavpisarev.github.io)**, the portfolio of Sviatoslav Pisarev,
Chemistry Ph.D. student at the CUNY Graduate Center and Graduate Researcher in the
[Matsui Lab](https://thematsuilab.github.io/) at Hunter College.

The site covers my research (from rare-earth intermetallics to MOF–polymer composites to iron oxide nanocages and
cancer research), the software I've built, presentations, teaching, skills and contact details.

## Features

- **Research-journey animation** (canvas, no libraries): an *RERE'*Ir₂Ge₄ crystal morphs into a ZIF-8 framework with a
  PEG chain threading through it, then into nanocages in an alternating magnetic field that break up a collagen mesh while
  MDA-MB-231 cells die. It is labeled as a conceptual illustration, not a result.
- **Projects** section featuring [Collagen Reflectance Analyzer](https://github.com/SviatoslavPisarev/CollagenAnalyzer)
  and the [Matsui Lab website](https://thematsuilab.github.io/).
- Light and night mode (follows the system setting, remembered per visitor), responsive layout, reduced-motion support. The content
  stays readable without JavaScript.
- Plain HTML, CSS and JavaScript: no build step, no dependencies, hosted on GitHub Pages.

## Structure

| Path | Contents |
|---|---|
| `index.html` | all page content |
| `assets/css/style.css` | layout, colors and fonts (design tokens at the top) |
| `assets/js/main.js` | navigation, theme switch, counters, poster viewer |
| `assets/js/journey.js` | the research-journey animation |
| `assets/js/config.js` | links, hero option |
| `assets/img/` | portrait, poster, social preview image, favicon |
| `404.html`, `robots.txt`, `sitemap.xml` | error page and search-engine files |

## Editing

| What | Where |
|---|---|
| Text, sections, research, presentations | `index.html` |
| Hero animation with or without cancer cells (`hero.cells`) | `assets/js/config.js` |
| LinkedIn, ORCID, Google Scholar, CV link, GitHub username | `assets/js/config.js` |
| Collagen Analyzer version and test count | `index.html` → `#collagen-analyzer` |
| Search-engine data about me (JSON-LD) | top of `index.html` |
| Colors, fonts, layout | `assets/css/style.css` |
| Photo, poster, link-preview image | `assets/img/` (keep the same file names) |

After changing a CSS or JS file, raise the `?v=` number on its link at the top and bottom of `index.html`, so visitors'
browsers load the new version instead of a cached copy.

## How this site was made

The site's code was built using **Claude**, Anthropic's AI assistant, from my requirements, design choices and feedback.

## License

The code (HTML, CSS and JavaScript) is released under the [MIT License](LICENSE).

The content is not covered by that license: the text about me, my photo, the research poster and other
images are © Sviatoslav Pisarev, all rights reserved. If you reuse the code for your own site, please replace them
with your own.
