# Virtual Olympiad landing page

The page at [volympiad.org](https://volympiad.org): what Virtual Olympiad is, and the way to the Database, Judge and
Arena. SvelteKit 2, Svelte 4, Tailwind 3, shadcn-svelte.

## Commands

Requirements: Node 24, npm 11.

```sh
npm ci
npx playwright install chromium   # once, for the tests
npm run dev                       # http://localhost:5173
npm run verify                    # types, formatting, production build, browser tests
```

`npm run format` fixes the formatting. The tests use port 4173, which must be free.

## Where things are

| Path                             | What                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `src/lib/siteConfig.ts`          | Names, links, the products, the Arena's modes and the size of the library                               |
| `src/lib/server/problems.ts`     | The problems on the page, in LaTeX; typeset at build time                                               |
| `src/lib/components/figures/`    | The figures of the products, made of HTML                                                               |
| `src/lib/components/Mark.svelte` | The marks of the four sites, always in the color of the text                                            |
| `src/app.css`                    | Colors, fonts and the setting of problems, the same as on the other sites                               |
| `src/routes/+page.svelte`        | The page; the credits at its end must name every problem it shows                                       |
| `src/routes/team/+server.ts`     | Sends the former team page to the home page                                                             |
| `static/`                        | Icons, `link-preview.png` (1200 x 630), and the fonts Geist and New Computer Modern with their licenses |

The numbers in `siteConfig.ts` are typed by hand: compare them with the Database's home page when the library grows.

## Deployment

Cloudflare Pages builds `main` with `npm run build` and `adapter-auto`. The home page is prerendered; the redirect and
the error page run in the Pages function.
