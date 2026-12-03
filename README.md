# Plumb-Tech Plumbing and Gas — Homepage Redesign Concept

A premium, mobile-first, single-page homepage redesign concept for
**Plumb-Tech Plumbing and Gas** (Adelaide, South Australia) —
residential & commercial plumbing contractor.

> This is a design demonstration. The live business site is at
> [plumbtechplumbing.com.au](https://plumbtechplumbing.com.au/).

## Tech

- HTML5 (semantic, accessible)
- CSS3 (custom properties, mobile-first, no frameworks)
- Vanilla JavaScript (no dependencies)
- GitHub Pages ready (static, relative paths, `.nojekyll` included)

## Structure

```
├── index.html          # Homepage
├── css/style.css       # Design system + styles
├── js/script.js        # Interactions (nav, reveal, FAQ, back-to-top)
├── assets
│   ├── images/         # Original business photography + illustrative visuals
│   └── logo/           # Original brand logo (full, mark, white, favicons)
├── .nojekyll
└── README.md
```

## Design notes

- **Brand palette** extracted from the original logo & site photos:
  blue `#2183C9`, steel grey `#818889`, hi-vis orange `#E8512D` (uniform accent), ink `#101418`.
- **Typography:** Oswald (display) + Inter (body), per brand brief.
- **Icons:** inline SVG (Lucide-style), consistent stroke style.
- Some visuals are AI-generated for illustration and are marked as such in the footer;
  genuine business photography is used in the "From the Field" section.
- `noindex, nofollow` is set so this demo does not compete with the live site in search.

## Local preview

Open `index.html` directly, or serve statically:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## GitHub Pages

Enable Pages on this repository (branch: default, folder: `/root`). No build step required.
