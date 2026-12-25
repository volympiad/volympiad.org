# Virtual Olympiad landing page

The page at [volympiad.org](https://volympiad.org): the name, a search field that goes to the Database, and the way to the
Database, Judge and the Arena. SvelteKit 2, Svelte 4, Tailwind 3.

## Commands

Requirements: Node 24, npm 11.

```sh
npm ci
npx playwright install chromium   # once, for the tests
npm run dev                       # http://localhost:5173
npm run verify                    # types, formatting, production build, browser tests
```

`npm run format` fixes the formatting. The tests use port 4173, which must be free, and never reach the live sites.

## Where things are

| Path                              | What                                                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `src/lib/siteConfig.ts`           | Names, addresses, the three sites with their links, the subjects, and the size of the library                         |
| `src/routes/+page.svelte`         | The page, made of the components beside it                                                                            |
| `src/routes/Opening.svelte`       | The name, the search field and the mark drawn large; its tip stands where two panels meet                             |
| `src/lib/server/famousProblem.ts` | The famous problem in LaTeX, typeset at build time, with its credit                                                   |
| `src/lib/openRooms.ts`            | How many rooms are open in the Arena                                                                                  |
| `src/lib/look/`                   | Fonts, colors and shared classes, see below                                                                           |
| `src/routes/team/+server.ts`      | Sends the former team page to the home page                                                                           |
| `static/`                         | Icons, `link-preview.png` (1200 x 630), and the fonts Geist, Libre Caslon and New Computer Modern with their licenses |

**The size of the library** ("over 125,000 problems …") is typed by hand in one place, `librarySize` in `siteConfig.ts`. When
the library changes, compare it with the front page of the Database.

**The look** is the same on all four sites. `fonts.css` and `tokens.css` are the files of the Database, unchanged. `look.css` is
made for Tailwind 3 from the Database's `look.css`, and `tailwind.theme.js` names its colors and fonts. Change them there first,
never here alone.

**Open rooms.** The page is static. After it has loaded it asks `https://arena.volympiad.org/lobby` for the public rooms and says
how many there are. The Arena allows this for `https://volympiad.org` only, so a local copy does not ask. Without an answer, or
with no rooms, nothing is said.

## Deployment

Cloudflare Pages builds `main` with `npm run build` and `adapter-auto`. The home page is prerendered; the redirect and
the error page run in the Pages function. The page links into the new Database, Judge and Arena, so push it after they are live.
