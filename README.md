# Sol & Ember Intensity Visualizer

A standalone, responsive HTML5/CSS3/Vanilla JavaScript component for the Sol & Ember hot yoga and barre class schedule page.

## Features

- Three selectable intensity tiers: Restorative, Flow, and Inferno
- Smooth color, meter, text, and icon transitions without page refreshes
- Responsive layout for mobile portrait and desktop browsers
- Accessible buttons, slider labels, `aria-live` content updates, and reduced-motion support
- Self-contained source files with no build step required

## File Structure

```text
sol-ember-intensity-visualizer/
├── index.html
├── README.md
└── src/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```


## How to Run

Open `index.html` directly in any modern browser.

For IntelliJ IDEA:

1. Open IntelliJ IDEA.
2. Select **File > Open** and choose this project folder.
3. Open `index.html`.
4. Use the built-in browser preview or right-click and choose **Open in Browser**.
5. Use **Local History > Show History** to review iterations while editing.

## How to Adjust Intensity Parameters

Open `script.js` and edit the `INTENSITY_TIERS` array. Each tier controls:

- `name`
- `heatRange`
- `lighting`
- `demand`
- `title`
- `description`
- `energy`
- `roomTone`
- `rhythm`
- `bestFor`
- `colors`
- `icon`

Example:

```js
{
  name: 'Inferno',
  heatRange: '98°F – 105°F',
  demand: 'High intensity',
  energy: 96,
  icon: 'fire'
}
```

To add new SVG artwork, update the `icons` object in `script.js` and reference the new icon key in a tier.

## Accessibility Notes

- The toggle buttons use `aria-label` and `aria-pressed`.
- The slider has a clear accessible label.
- Dynamic class information is placed in `aria-live="polite"` regions.
- Motion is reduced automatically when the visitor has `prefers-reduced-motion: reduce` enabled.

## Quality Checklist

- No page refreshes during interaction
- No external JavaScript dependency
- Modular JavaScript functions for easy integration
- CSS Grid/Flexbox layout
- Responsive breakpoints included
- No console logging or expected console errors

## Deployment

This folder can be deployed directly to GitHub Pages, Netlify, Vercel, or any static hosting provider. Upload the folder contents and set `index.html` as the entry page.
