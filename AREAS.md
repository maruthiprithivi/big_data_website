# How the site is put together

Vite and React, deployed to Cloudflare Workers as a single-page app. Styles are the IS459 design system, plain CSS.

## Who owns what

| Folder | Area |
| --- | --- |
| `src/pages/home` | Home |
| `src/pages/labs` | Weekly labs, setup, fixes, learning path |
| `src/pages/playground` | Browser exercises |
| `src/pages/architectures` | Architectures and case studies |
| `src/pages/learn` | Curriculum and concepts |
| `src/pages/motion` | Videos and motion graphics |

An area changes only its own folder, plus `public/<folder name>/` (for example `public/playground/`) for files served as they are and `scripts/<area>/` for its build scripts. Everything else is shared: ask for a change to it, `package.json` included. Push to your own branch from `redesign`.

## Adding pages

`src/pages/<area>/index.js` exports `routes`, a list of `{ path, component }`. Paths are full paths for React Router 6, for example `/labs/:week` or `/learn/*`. Load large pages with `lazy()`. Nothing else needs editing.

## Styles

Use the classes in `src/design/is459.css` first (`wrap`, `band`, `field`, `btn`, `lane`, `cells`, `step`, `term-box`, `note`, `tabl` and so on) and the variables in `src/design/tokens.css`. No new colours, fonts, gradients or shadows. Extra rules go in `<area>.css` inside your folder, imported by your component, with class names that start with the area name (`.labs-qs`). Every page must work at 390px and 1440px, light and dark, with reduced motion.

## Shared parts, in `src/shared`

| Import | For |
| --- | --- |
| `PageOpening` | Top of a page: crumb, h1, lead, tab title |
| `cards.jsx`: `PictureCards`, `PictureCard`, `Squares`, `SectionNav`, `NextStep` | Choosing where to go, and what to do next |
| `os.jsx`: `OsSwitch`, `useOS`, `Os` | macOS or Windows, remembered site-wide |
| `code.jsx`: `Command`, `Code`, `Blank`, `CopyButton` | Commands, output with blanked values |
| `Note`, `Icon` | Notes and the icons |
| `store.js`: `useStored`, `useSteps` | Saved in the browser: ticks, notes, choices |
| `canvas.js`: `useStage`, `box`, `text`, `reducedMotion` | Canvas figures |
| `course.js`: `WEEKS`, `labPath`, `REPO` | Week names and links |
| `../design/yt-film.js` | Video player element |

Link between pages with `Link` from `react-router-dom`.

## Keep it visual

A student should know where to go without reading. An index page is picture cards, not tables or paragraphs. A lead is one sentence. A card has a name and at most one short line. A topic page opens with a diagram or a figure the student can press. Longer text goes under it, short, or inside `<details>`. No page opens with a question to answer before anything is shown. Every page ends with `NextStep`.

## Content rules

No university name, logo or classification label. No lab answers. No invented numbers. British spelling, sentence case.

The old site is on `main` in `src/App.jsx`: `git show origin/main:src/App.jsx`.
