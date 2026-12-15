# JCAC · The Art of Heritage

The primary homepage at / follows the owner-supplied architectural reference. Demo 2 remains a separate indigo concept at /demo-2/. Both use the same routes, forms, Supabase client, content and official logo.

## Homepage

src/Heritage.tsx contains the cinematic hero, cultural strip, discovery grid, Aaroha banner, upcoming list, architectural line motif and footer. src/heritage.css scopes the palette and sizing to these components and the existing header. Main.tsx retains routing and the shared navigation. Cormorant Garamond 500 and italic are paired with Manrope. The CSS uses warm ivory #F5F1E8, forest #103C32, deep green #082F25, footer #092C23, champagne #D5B77A, sandstone #E8DFD0 and text #17251F.

The hero changes every 7.5 seconds. It supports swipe, keyboard arrows, manual navigation and pause. Keyboard focus pauses rotation. Under reduced motion, autoplay and decorative animation start disabled. The editorial collection stacks below 701px. The newsletter input carries the email to the existing consent form. Preview cannot store submissions.

## Photography and content

All photographs come from the existing JCAC inventory. The opening view uses 7.webp, the brick-and-concrete entrance hall. It has different sunlight and framing from the mockup. The original dance and tabla subjects, 30.webp and 33.webp, are monochrome course artwork with a warm CSS treatment. They are softer than the sample photographs. Image 37 is the architectural exhibition, and 50 is the Kathak class. No generated photographs have been used. Refer to CONTENT_INVENTORY.md for the underlying URLs and rights checks. Confirm publication permissions with JCAC.

The existing feed only has past events. Active events are sorted by start time and capped at three. Date and category are shown because no standalone venue field exists. The empty state links to the archive. No mockup dates have been published. The footer uses the listed Instagram and Facebook profiles. No verified YouTube URL was provided.

## Deployment notes

The local seed orders Spaces for Expression first. A hosted database with existing slides retains the administrator's order. Set the architecture slide first in the CMS for the same opening. There is no schema change. See README.md for staging checks. Run npm run e2e against the local dev server, then node heritage-check.mjs for reduced-motion full-page images at 390, 924 and 1440px and overflow checks at all requested widths. The Lighthouse measurements in qa/lighthouse.json are for a local preview build only.
## Museum extension

The main site now shares the ivory header, forest footer and navigation across its public routes. The separate /demo-2/ presentation remains available. Home previews use the existing records. The newsletter remains part of the footer to avoid duplicating its email field. The archive uses six selected photographs and links to the full 20-image viewer.

The academy fees and timetable read the existing course body format. Preserve the faculty line, age and weekday/time line separated by middle dots, and monthly fee line when editing. No database schema or authentication changes were made. No faculty portraits, detailed biographies, workshop dates or teaching credits were available. The founder section displays the full saved dedication excerpt. Venue photographs are limited to the supplied views and the café has a single image. There is no published upcoming event. Unsupported programmes and exhibition details are omitted.

New components and styles live in src/Showcases.tsx, src/PublicPages.tsx, src/Academy.tsx and src/museum.css. Integration updates are in src/main.tsx, src/Heritage.tsx, src/heritage.css and src/sections.tsx. generate.mjs and public/sitemap.xml include /academy/fees. The admin functionality and backend were left intact.

Run node museum-check.mjs with the Vite development server at port 5173. The browser uses Chrome, reduced motion and widths 320, 375, 390, 768, 1024, 1280, 1440 and 1920. QA output in qa/museum contains 64 public views at 390 and 1440px, plus two overview sheets. The 20 gallery image routes are captured as fullscreen viewer states. The Lighthouse JSON covers only the local homepage preview build and does not certify WCAG compliance or hosted performance.
