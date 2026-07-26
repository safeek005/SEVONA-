# SEVONA — Web

## Status

**Restructured this pass: the site is now multi-page, not a single
long homepage.** About, Services, Process, and Contact each moved to
their own dedicated route — `/about`, `/services`, `/process`,
`/contact` — and the homepage now carries only short teasers for
each, linking out. Nothing on the homepage replays a dedicated page's
full experience:

- **`/about`** is a calm, textual article — the same belief and
  philosophy as before, told in prose with pull-quotes. No pin, no
  silence beats, no scroll-cinematic replay of the old Story sequence.
- **`/services`** carries the full Capabilities experience, alternating
  layout and the automation chapter's pin included — this is the one
  dedicated page that *does* get the full cinematic treatment, since
  showing a services page's best moment doesn't have the "haven't I
  seen this already" problem About would have.
- **`/process`** is the existing four-step detail, standalone.
- **`/contact`** blends both: the progressive "What are you trying to
  build?" question flow, followed by a conventional Name/Email/Subject
  /Message form for anyone who'd rather skip the conversation and just
  send a message.

**Projects are now real, not fictional.** CivicOS, MeshAid, Vortex
Motorsports, and Continuum are retired. `content/projects.ts` now
holds three real, shipped projects — the Personal Portfolio, Spice
Garden, and Elevate Digital — each with a real cover screenshot
(`/public/projects/*.png`) and a full documentary case study written
honestly (no invented metrics; the Elevate Digital case study is
explicit that its own demo content's example stats are illustrative,
not verified outcomes).

**Homepage background rhythm:** two dark sections now interrupt the
teaser flow (the Services teaser and the Contact teaser), alternating
with the light sections around them — more frequent than the site's
original single-dark-moment restraint, landing between "one dark
moment total" and "alternates every section," per an explicit judgment
call rather than either extreme.

**Nav now points at real routes**, not homepage anchors, and uses
`next/link` for client-side navigation between them; the logo links
home (`/`) instead of scrolling to a same-page anchor.

## Folder structure

```
app/
  layout.tsx          generateMetadata from getSEO('home')
  page.tsx             async Server Component — fetches hero + nav content
  work/[slug]/page.tsx  scaffold only, see file-level comment
  globals.css
components/
  opening/             Opening Experience — now prop-driven, no hardcoded copy
  layout/               Nav — takes `links` as a prop
  work/                ProjectIndexPreview — reference component, not yet mounted
content/               Editorial content instances
data/                  Structural/config content instances
lib/
  content/             Accessor functions — the future CMS integration point
  hooks/               useLenis, useMouseParallax, useHeroScrollProgress
  tokens.ts            Colors, easing curves, timing constants
types/                 Every content interface, barrel-exported from types/index.ts
```
