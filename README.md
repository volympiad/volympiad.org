# Virtual Olympiad landing page

The page at [volympiad.org](https://volympiad.org): what Virtual Olympiad is, a search field that goes to the problems of
Judge, where they can be solved, and the way to Judge, the Arena and the Database. SvelteKit 3, Svelte 5 with runes, Tailwind 4, as on those three. All of it is
built ahead: there is no server code.

## Commands

Requirements: Node 24, npm 11.

```sh
npm ci
npx playwright install chromium   # once, for the tests
npm run dev                       # http://localhost:5173
npm run build                     # the page as it is published, in .svelte-kit/cloudflare
npm run preview                   # the built page on http://localhost:4173, with the answers of Cloudflare Pages
npm run look                      # take the look of the four sites from ../database, see below
npm run verify                    # copies of the look, types, formatting, production build, browser tests
npm run test:live                 # before a push, see Deployment
```

`npm run format` fixes the formatting. The tests use port 4173, which must be free. Only `test:live` reaches the live sites.
They run with scroll bars that take room, which Playwright hides otherwise: `tests/frame.test.ts` proves that a page is as
wide with one as without, and `tests/scrollbars.test.ts` tries the site's own scroll bar.

## Where things are

| Path                              | What                                                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `src/lib/siteConfig.ts`           | Names, addresses, the three sites with their links, the contests people know, and the size of the library             |
| `src/routes/+page.svelte`         | The page, made of the components beside it                                                                            |
| `src/routes/Opening.svelte`       | The heading, the search field and the mark drawn large; its tip stands where two panels meet                          |
| `src/routes/ProductPanel.svelte`  | A site on a panel in its color, with the figure of its own front page (`src/lib/components/figures/`)                 |
| `src/lib/server/famousProblem.ts` | The famous problem in LaTeX, typeset at build time, with its credit; the text is the Database's                       |
| `src/lib/openRooms.ts`            | How many rooms are open in the Arena                                                                                  |
| `src/lib/look/`                   | Fonts, colors and shared classes, see below                                                                           |
| `src/lib/scrollbar/`              | The scroll bar, drawn over the page where it takes no room; the same on all four sites                                |
| `src/routes/404/`                 | The page for an address that does not exist, see Deployment                                                           |
| `static/`                         | Icons, `link-preview.png` (1200 x 630), and the fonts Geist, Libre Caslon and New Computer Modern with their licenses |
| `static/_redirects`, `_headers`   | Rules for Cloudflare Pages: the former team page leads to the home page; built files are kept by the browser          |
| `scripts/answer-as-pages.ts`      | Makes `npm run preview` and the tests follow `_redirects` and show `404.html`                                         |

**The size of the library** ("123,000 problems from 540 contests") is typed by hand in one place, `library` in `siteConfig.ts`:
the numbers on the Database's front page, rounded down. `npm run test:live` fails when they are out of date.

**The look** is the same on all four sites and is changed in the Database first. `npm run look` then takes it from
`../database`: the files in `src/lib/look/`, the scroll bar and its checks, the search for backgrounds under the pointer,
and `Mark`, all unchanged; `scripts/take-look.ts` has the list, and `npm run verify` fails when a copy differs. The other
components are this site's own; the three figures are those of the front pages of Judge, the Arena and the Database. Two
things differ here, both in `src/routes/layout.css`: the panels keep their colors in the dark theme, because three of them
stand side by side, and what changes under the pointer also changes under a finger.

**Open rooms.** The page is static. After it has loaded it asks `https://arena.volympiad.org/lobby` for the public rooms and
adds a link, "3 open rooms", to the panel of the Arena. The Arena allows this for `https://volympiad.org` only, so a local
copy does not ask. Without an answer, or with no rooms, there is no link.

## Deployment

Cloudflare Pages builds `main` with `npm run build` and publishes `.svelte-kit/cloudflare`, so a push publishes the page. What
the build needs is in the repository, and nothing has to be set at Cloudflare:

- `.node-version` names the version of Node. The build image brings an older one, which SvelteKit does not run on.
- `adapter-static` writes files only, into the folder with that name (`vite.config.ts`). `adapter-cloudflare` is of no use here:
  since its version 9 it builds for Workers and refuses Pages.
- Pages answers an unknown address with `404.html`, which is the route `/404`, and `/team` by `static/_redirects`.

The page leads into the other three sites, so push it after they are live, and only when this passes:

```sh
npm run test:live
```

It builds the page here and reads the live sites and GitHub: every link into the other sites leads to a page (the Arena's front
page needs the place `#start`, and `#rooms` where rooms are open), the code of the Database is public and has its issues switched
on, the size of the library is that of the Database, and the Arena lets this site count its open rooms. If the size differs,
correct `library`.
