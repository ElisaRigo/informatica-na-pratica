# Project architecture
- Keep enlarged action labels and icons scoped to the active page root (`.hc5-harmony` on `/` and `/home-copia-5`, `.home-harmony` on `/computador`), so archived pages stay unchanged.
- Select the fixed checkout with `homeSections`, visible at all viewport widths without a countdown; scope its green 3D-pill look, pulse, shine and nearby WhatsApp positioning to the active page root so archive controls remain unchanged.
- Inline the home-only early HTML and stylesheet through Vite; reveal React only when the home mounts and preserve scroll, so lazy loading never replaces the first screen with a blank screen.
- Keep `/home-copia-2` and `/home-copia-3` on their own independent copied sales modules so future edits never change the current home or earlier backups.
- Keep the programs row in /informa local to that page so copying its presentation never links edits to /icone-2 or /info.
- Keep `/informa`, `/informatica`, and `/prof-elisa` on independent copied presentations from `/home-copia-3` (light theme), with distinct page-root stylesheet scopes, so future edits never alter sibling or historical pages.
- Keep experimental sales pages in independently routed page modules so comparing a new funnel never changes existing or historical pages.
- Keep the independence sales experience and its outcome selector in its own page folder, with theme tokens scoped to the page root, so interaction and design changes remain isolated.
- Keep /informa3 in its own copied page modules and scope its stylesheet to its page root so future edits do not affect earlier copies.
- Pass the opt-in `remarketingTop` presentation variant from /info (page file HomeAnterior2.tsx); shared historical pages keep the default top layout to prevent cross-page visual changes.
- Use existing Hotmart tracking helpers for purchase actions so checkout events remain consistent across sales variants.
- Scope experimental page theme tokens to its root class so design exploration does not change other pages.
- Keep highlighted-text contrast scoped by surface tone: dark sections must resolve `--primary` to a lighter value than light surfaces (via a CSS layer that unlayered theme scopes can still override), so highlight text stays readable on dark without washing out solid blue fills that carry white text.
- Keep page hero/cover images as local files under `public/images/` rather than CDN asset pointers, so they render in the sandbox preview and on the live site.- Keep /info and /informa on their own copied modules under `src/paginas/<page>/`, so edits to one page never change the other or the historical v2909 pages.

- Never emit purchase or sales conversions from a thank-you page visit; only the payment provider or a verified paid transaction may confirm a sale, preventing false purchases and reload duplicates.
- Pass page-specific headlines into the shared historical sales module as opt-in content, keeping edits isolated from sibling pages.
- Pass page-specific header logos as opt-in props to the shared historical sales module so sibling headers stay unchanged.
- Keep /informatica on its own copied module under `src/paginas/informatica/`, with the previous informatica page preserved at /informatica-copia, so edits never change the home (/) or historical pages.

- Keep `/versao-07-07` on its own copied presentation from the v0607 archive, not the repurposed `/versao-06-07` route, so historical restoration does not change existing pages.
- Keep `/versao-28-10` on its own copied presentation from the home snapshot at the end of October 28, 2026, so edits to the restoration never change the home or other archive routes.
- Keep `/versao-08-07` and `/08-07` on their own copied page module; pass the opt-in `artHero` variant only to `/08-07`, so its recreated art fold never changes the default archive presentation.
- Keep the home-derived instructor presentation in `/08-07` locally copied and styled within its page scope, so future edits never affect the home.
- Keep home-derived floating purchase and WhatsApp controls locally copied in `/08-07`, preserving tracking helpers and scoped styling so later edits remain isolated.
- Keep `/versao-17-07` on its own copied presentation and supporting presentation components from the July archive (no saves between July 6 and July 26), so edits never alter the home or sibling archives.
- Keep `/versao-17-06` on its own full snapshot under `src/versoes/v1706/` (last saved state before 17/06/2026, commit 52d9d8e6 of 15/06), with imports rewritten to the snapshot, so edits never change sibling archive routes.
- Pass the opt-in `imageHero` variant (owner's finished art image with play hotspot) only to `/computador`, so `/versao-08-07` and `/08-07` keep their own first folds.
- Observe only the `/computador` inline video player's viewport visibility while playing and unmount its iframe when fully offscreen, so returning visitors see the cover and audio cannot keep playing offscreen.
- Keep the home FAQ and its integrated teacher-contact strip in a locally scoped module selected by `homeSections`, using the floating WhatsApp avatar and receiving the existing WhatsApp URL and tracking callback, so historical pages and contact reporting stay unchanged.
- Pass the opt-in `homeSections` variant to `/computador` within its own module and to the shared `/` + `/home-copia-5` module; the copied sections and their scoped styles never change `/08-07` or `/versao-08-07`.
- Keep `/home-copia-4` on its own full copy of the home module under `src/paginas/home-copia-4/`, with every style class renamed to the `hc4-` prefix and its own page file, so edits to the copy never change `/` or any sibling page.
- The home `/` and `/home-copia-5` render the independent module under `src/paginas/home-copia-5/`, with `hc5-` scoped styles; edits there never change `/06`, `/home-copia-4` or any sibling page. Its instant first paint uses `public/images/home5-instante-*.jpg` inlined via Vite from that folder's `initial-home.html`; retake both screenshots whenever its first screen changes. The previous home remains at `/06`, and the art home remains at `/computador`.

- Keep `/versao-05-07` on the isolated end-of-day July 5 snapshot (commit 6ead7fe5), with local presentation dependencies and root-scoped historical styles; reuse only byte-identical archived media so other routes never change.

- Keep `/06` on its own July 6 snapshot module (commit 13893ff6) with local dependencies and root-scoped styles; requested edits stay local so sibling archives never change.
- Fit `/06` purchase labels to the actual button width with ResizeObserver, accounting for icons and loaded fonts, so larger text stays on one line without changing purchase actions.

