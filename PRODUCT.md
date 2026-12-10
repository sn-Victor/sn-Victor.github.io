# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output), deployed to GitHub Pages from `sn-Victor.github.io` by a GitHub Actions workflow. The user chose "a framework (Astro/Next)"; Astro was picked because the site is static content with a few interactive islands (video players), and Astro ships zero JS by default.

## Users

Recruiters and hiring managers screening Victor Curran for software engineering internships and roles. They arrive from a résumé, LinkedIn, or GitHub, spend a minute or two, and decide whether to reach out or open a case study.

## Product Purpose

Victor's portfolio. Success is a recruiter understanding, quickly, that Victor designs, builds, ships and runs real production systems end to end, then emailing him or opening a case study.

## Positioning

Two kinds of real work, grouped by context on the page (user decision, 2026-12-02):

- **Independent projects**, built on Victor's own: Parity, a Maya and Blender → USD → Unreal pipeline whose viewport matches the game (public repo, leads the page), and Pressure Crew, a co-op Roblox game in closed testing.
- **Production work** at a real business (Settlemyre Nursery, a family-owned garden center), as its sole engineer: a shared texting inbox used by 9 staff, an accounting pipeline posting hundreds of bills a month to QuickBooks, and a headless retail + wholesale storefront that passes Core Web Vitals. Each has a written case study and a 22-second demo video.

Headline (user-approved 2026-12-02): "Software engineer and CS student building apps, tools and games end to end." Role: Software engineer.

## Operating Context

- Visitors skim on laptops and phones between other candidates.
- Case studies live in public GitHub repos; the portfolio links out to them.
- Demo videos (MP4, 1920×1080, 22 s, with music) and posters exist for the three production case studies. Parity's video is a 56 s reel made from its own output (recorded Blender and Unreal sessions, the same helmet in Blender, Maya and Unreal's game frame, a Maya shot next to Unreal's game frame, the material comparison, `parity review`, `parity edit`, the Maya panel), with a quiet music bed. Its Unreal frames are true game frames (re-cut 2026-12-09: the first cut's came from a broken scene capture).

## Capabilities and Constraints

- Static site on GitHub Pages; no server, no forms backend.
- Contact by email (curranvs@appstate.edu), LinkedIn, GitHub. **No phone number** on the public page (user decision).
- Education: B.S. Computer Science + Data Science Certificate, Appalachian State University, graduating **Dec 2027** (user confirmed); earlier coursework at Southern New Hampshire University (Jan 2022 – Dec 2024).
- Projects shown: Independent projects (Parity, then Pressure Crew; Pressure Crew's repo is private, no public link yet), then Production work (the three case studies). Older side projects (Jade-Trade, PrimescapeNC, the local AI phone agent) were removed at the user's request (2026-11-13). Digital Labs 365 stays under Experience.

## Brand Commitments

- Name: Victor Curran. Handle: sn-Victor.
- The portfolio is Victor's, as a CS student growing a developer portfolio. It must not be themed around, branded by, or tied to Settlemyre Nursery (user, 2026-11-12): no nursery/garden visual world, no Settlemyre logo or colors as identity. Settlemyre appears only as a factual employer/client name inside the work.
- Voice: plain, specific, first person; claims backed by the case studies (no generic buzzwords).

## Evidence on Hand

- Parity (independent, public repo github.com/sn-Victor/parity-pipeline): claims come from README.md and docs/DESIGN.md on its origin/main only, not from unmerged branches. Stated there: 39 validation rules run with the same code in Maya, Blender, Unreal and CI; the generated GLSL matches the NumPy reference within 1/255 across the nine library materials; `parity match` proves Maya and Blender exports give Unreal the same actors, materials, game data, lighting and camera; packages run in Maya 2027 and Unreal Engine 5.8 (by hand) and Blender 4.5 and 5.3 (automated). Comparison renders: scripts/render-parity-compare.py (measured 1/255 on 2026-12-02).
- Case studies (public repos):
  - Team Messaging Platform — github.com/sn-Victor/team-messaging-platform-case-study (video: media/messenger-demo.mp4)
  - Accounting Automation Pipeline — github.com/sn-Victor/accounting-automation-case-study (video: media/pipeline-demo.mp4)
  - Headless Retail and Wholesale Storefront — github.com/sn-Victor/headless-storefront-case-study and github.com/sn-Victor/settlemyre-website-case-study (video: media/website-demo.mp4)
- Local video sources: ~/projects/{messenger,pipeline,website}-brag/brag-output/brag.mp4 + brag.jpg.
- Metrics stated in case studies: 9 active staff (Messenger); hundreds of bills/month, two companies, ~22,000 lines, 50 builds (Pipeline); LCP 1.1 s, INP 98 ms, CLS 0.05, ~200 legacy redirects, 33,000-line theme replaced (Storefront).
- The old site's percentage claims (+60% organic traffic, +35% revenue, −40% deploy errors, +25% accuracy, +72%, +80%) are the user's own earlier claims; keep them only where already stated, never add new numbers.
- No testimonials exist; do not invent any.

## Product Principles

1. Show the work first: the case studies and their videos are the headline.
2. Every claim traces to a case study or the user's own prior copy.
3. A recruiter gets the point in one screen and can reach Victor in one click.
4. Fast and light: the page itself must feel like the Core Web Vitals claim it makes.

## Accessibility & Inclusion

Videos are muted-by-default previews with visible controls and captions-free on-screen text; respect prefers-reduced-motion (no autoplay motion for those users). WCAG AA contrast.
