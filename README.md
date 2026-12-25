# Virtual Olympiad landing page

The page at [volympiad.org](https://volympiad.org): what Virtual Olympiad is, a search field that goes to the Database, and the
way to the Database, Judge and the Arena. SvelteKit 2, Svelte 4, Tailwind 3.

## Commands

Requirements: Node 24, npm 11.

```sh
npm ci
npx playwright install chromium   # once, for the tests
npm run dev                       # http://localhost:5173
npm run verify                    # types, formatting, production build, browser tests
npm run test:live                 # before a push, see Deployment
```

`npm run format` fixes the formatting. The tests use port 4173, which must be free. Only `test:live` reaches the live sites.
They run with scroll bars that take room, which Playwright hides otherwise: `tests/frame.test.ts` proves that a page is as
wide with one as without, and `tests/scrollbars.test.ts` tries the site's own scroll bar.

## Where things are

| Path                              | What                                                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `src/lib/siteConfig.ts`           | Names, addresses, the three sites with their links, the subjects, and the size of the library                         |
| `src/routes/+page.svelte`         | The page, made of the components beside it                                                                            |
| `src/routes/Opening.svelte`       | The heading, the search field and the mark drawn large; its tip stands where two panels meet                          |
| `src/routes/ProductPanel.svelte`  | A site on a panel in its color, with the figure of its own front page (`src/lib/components/figures/`)                 |
| `src/lib/server/famousProblem.ts` | The famous problem in LaTeX, typeset at build time, with its credit; the text is the Database's                       |
| `src/lib/openRooms.ts`            | How many rooms are open in the Arena                                                                                  |
| `src/lib/look/`                   | Fonts, colors and shared classes, see below                                                                           |
| `src/lib/scrollbar/`              | The scroll bar, drawn over the page where it takes no room; the same on all four sites                                |
| `src/routes/team/+server.ts`      | Sends the former team page to the home page                                                                           |
| `static/`                         | Icons, `link-preview.png` (1200 x 630), and the fonts Geist, Libre Caslon and New Computer Modern with their licenses |

**The size of the library** ("over 129,000 problems …") is typed by hand in one place, `librarySize` in `siteConfig.ts`, in the
words of the Database's front page. `npm run test:live` fails when the two differ.

**The look** is the same on all four sites and is changed in the Database first. `npm run look` then takes it from
`../database`: `fonts.css`, `tokens.css` and the scroll bar with its checks as they are, and `look.css` rewritten for
Tailwind 3 by `scripts/take-look.mjs`.
`tailwind.theme.js`, which gives Tailwind the names of the colors and fonts, is written by hand, and so are the three figures,
which are those of the front pages of the Database, Judge and the Arena. One thing differs here: the panels keep their colors in
the dark theme (`src/app.css`), because three of them stand side by side.

**Open rooms.** The page is static. After it has loaded it asks `https://arena.volympiad.org/lobby` for the public rooms and says
how many there are. The Arena allows this for `https://volympiad.org` only, so a local copy does not ask. Without an answer, or
with no rooms, nothing is said.

## Deployment

Cloudflare Pages builds `main` with `npm run build` and `adapter-auto`, so a push publishes the page. The home page is
prerendered; the redirect and the error page run in the Pages function.

The page leads into the other three sites, so push it after they are live, and only when this passes:

```sh
npm run test:live
```

It builds the page here and reads the live sites: every link leads to a page (the Arena's front page needs the places `#rooms`
and `#start`), the Database gives the same size of the library, and the Arena lets this site count its open rooms. If the size
differs, correct `librarySize`.
