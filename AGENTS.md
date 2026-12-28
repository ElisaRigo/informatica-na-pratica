# Project architecture
- Keep enlarged home action labels and icons scoped to `.home-harmony`, with matching early and mounted image-CTA overlays, so archived pages and early clicks stay unchanged.
- Select the home-only fixed checkout with `homeSections`, visible at all viewport widths without a countdown; scope its green 3D-pill look, pulse, shine and nearby WhatsApp positioning to `.home-harmony` so archive controls remain unchanged.
- Inline the home-only early HTML and shared scoped top stylesheet through Vite; reveal React only when the home mounts and preserve scroll and early video clicks, so lazy loading never replaces the top with a blank screen.
- Keep `/home-copia-2` and `/agora` on their own independent copied sales modules so future edits never change the current home or earlier backups; `/home-copia-3` redirects to `/agora`.
- Keep the programs row in /informa local to that page so copying its presentation never links edits to /icone-2 or /info.
- Keep `/informa`, `/informatica`, and `/prof-elisa` on independent copied presentations from the `/agora` module (`src/paginas/home-copia-3/`, light theme), with distinct page-root stylesheet scopes, so future edits never alter sibling or historical pages.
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
- Keep `/versao-08-07` and `/08-07` on their copied historical page module; pass the opt-in `artHero` variant only to `/08-07`, so its recreated art fold never changes the default home or historical presentation.
- Keep the home-derived instructor presentation in `/08-07` locally copied and styled within its page scope, so future edits never affect the home.
- Keep home-derived floating purchase and WhatsApp controls locally copied in `/08-07`, preserving tracking helpers and scoped styling so later edits remain isolated.
- Keep `/versao-17-07` on its own copied presentation and supporting presentation components from the July archive (no saves between July 6 and July 26), so edits never alter the home or sibling archives.
- Keep `/versao-17-06` on its own full snapshot under `src/versoes/v1706/` (last saved state before 17/06/2026, commit 52d9d8e6 of 15/06), with imports rewritten to the snapshot, so edits never change sibling archive routes.
- Pass the opt-in `imageHero` variant (owner's finished art image with play/buy hotspots) only to `/`, and keep `initial-home.html` matching it, so `/versao-08-07` and `/08-07` keep their own first folds.
- Observe only the home inline video player's viewport visibility while playing and unmount its iframe when fully offscreen, so returning visitors see the cover and audio cannot keep playing offscreen.
- Keep the home FAQ and its integrated teacher-contact strip in a locally scoped module selected by `homeSections`, using the floating WhatsApp avatar and receiving the existing WhatsApp URL and tracking callback, so historical pages and contact reporting stay unchanged.
- Pass the opt-in `homeSections` variant only to `/` so the home's redesigned lesson, first-value, instructor, testimonial, how-it-works, course-content, bonuses, second-value, certificate and guarantee sections, the removal of the quick-test section, and the "Viu como você também consegue aprender?" block that now sits between the lesson section and the first value section (extracted from the testimonials module), never change `/08-07` or `/versao-08-07`, which keep their own copied sections; each home art section uses its own scoped stylesheet.
- Keep `/home-copia-4` on its own full copy of the home module under `src/paginas/home-copia-4/`, with every style class renamed to the `hc4-` prefix and its own page file, so edits to the copy never change `/` or any sibling page.

- Keep `/versao-05-07` on the isolated end-of-day July 5 snapshot (commit 6ead7fe5), with local presentation dependencies and root-scoped historical styles; reuse only byte-identical archived media so other routes never change.

- Keep `/06` on the July 6 snapshot module with local dependencies and root-scoped styles so home changes never alter the archive.
- Keep `/` on an isolated snapshot of `/home-copia-5` under `src/paginas/home-principal/`, with `hp-` styles and local presentation dependencies, so edits to the home and saved copies never change each other.
- Inline the root-only mobile/desktop first-screen snapshots from `home-principal` through Vite; refresh snapshots and video hotspot geometry when its top changes, and reveal only after the mounted home images are ready, preserving early video clicks and scroll.

- Keep the home discount flow local to `home-agora`: all purchase controls request its dialog, and only accepting the gift emits checkout-start events with the actual discounted amount; historical helpers remain unchanged.

- Keep `/home-copia-5` under `src/paginas/home-copia-5/` with `hc5-` styles and local presentation dependencies; use the existing historical Hotmart helper for its direct offer so tracking remains consistent and sibling pages stay isolated.

- Keep `/home-copia-6` on its own snapshot of `/home-copia-5` under `src/paginas/home-copia-6/`, with `hc6-` styles and its own discount event and local presentation dependencies, so edits never change the source or other pages.
- Open the home checkout through the shared Hotmart helper's opt-in `sameTab` option with a URL that preselects no payment method, so tracking stays shared while historical pages keep their new-tab default.
