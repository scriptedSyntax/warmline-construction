# Warmline Construction

Build the first responsive version with the Warm Swiss visual system, starting with the shared page layout and navigation, then adding the estimator and project showcase.

Use the context as designed and generate a clean, modern, and efficient website. Add all given pages, interactive calculator, WhatsApp floating button with a popup after a few seconds, an offer popup after significant seconds prompting users to calculate how much their build would cost, and a back-to-top button.

# Locked
- Visual Direction: Warm Swiss Architectural system.
- Color Palette: Soft limestone background (#FBF9F5), card/panel chalk (#F3EFEA, #EAE5DE), deep warm charcoal typography (#1A1918), muted warm slate secondary text (#6B6761), subtle hairline borders (#E5DFD7), and warm terracotta accent (#C35D38) reserved for primary actions, active states, and technical callout badges.
- Whitespace & Layout: Significant, generous whitespace across all pages. 120px+ desktop container margins, expansive section padding, open breathing room around typography and components, avoiding dense corporate clutter.
- Typography: Clean, structured Swiss grotesque typography (Inter / Inter Tight) with high contrast and strict grid alignment.
- Pages to build:
  1. Home: Architectural hero with tagline "Building with structural discipline & modern engineering", high-impact NCA Class 5 badge, 4 key credibility stats (10+ Years Experience, NCA Class 5 Certified, Nationwide Delivery, Public & Private Delivery), hairline expandable services index, EPS innovation spotlight, featured projects showcase (Mioro Secondary Hall, Sewer Works, Cabro Works), KeRRA/KURA/NCA affiliations strip, and conversion banner.
  2. Services: Core capabilities (Building Works, Road & Cabro Paving, Water & Sanitation Infrastructure) and Specialized services (Project Supervision, Interior Finishes, Landscaping, Engineering Surveys, Design & Drawings, Solar).
  3. Affordable Construction Concepts: 3 core benefit pillars (Cost & Material Efficiency, Superior Thermal Insulation, Rapid Delivery), interactive EPS vs Beams & Blocks comparison toggle and matrix (Build Time 30-50% faster, Material Waste, Thermal R-value, Weight, Applications), and direct link to Estimator.
  4. Projects / Portfolio: Filterable gallery by sector (Residential, Commercial, Roads & Paving, Water & Sanitation) with modal project details, specifications, and scope descriptions.
  5. Interactive Cost Estimator: Step-by-step interactive calculator (Project type, Built Area SQM slider, Number of storeys, Traditional Masonry vs EPS Panel System toggle with "-35% Build Duration" badge). Generates instant KES ballpark estimate, estimated construction months, and a 1-tap "Send Estimate to WhatsApp for Detailed BOQ" button formatted with project parameters.
  6. About: Ledanie story since 2013, NCA Class 5 certification, Vision & Mission, Core Values (Safety First, Modern Methods, Quality Control, Partnership, Reliability, Cross-Sector Expertise), and leadership principles.
  7. Contact: Direct contact info (Octad Court - Riverline Estate, Bypass, Nairobi, Kenya; Phones 0799899588 / 0781 827 383; info@ledanieconstruction.com), interactive inquiry form with validation, and direct WhatsApp chat trigger.
- Navigation: Fixed/sticky clean architectural navbar with logo/wordmark, page links, and prominent [Cost Estimator] terracotta CTA button.
- Floating Actions:
  - Sticky floating WhatsApp action button with one-tap chat (linking to +254799899588).
  - Floating Back-to-Top smooth scroll button appearing on page scroll.
- Timed Popups:
  - Subtle WhatsApp quick-chat prompt popup appearing after 4 seconds with a friendly greeting and quick question prompts.
  - Interactive Estimate Offer modal appearing after 15 seconds (or on exit intent) asking "Planning a build in Kenya? Find out your estimated construction cost in 60 seconds" with a direct button leading into the Estimator.

# Open
- Architecture & routing: React Router / TanStack Start with smooth page transitions, responsive drawer navigation on mobile, and active page indicators.
- Kenyan Construction Cost Algorithms: Realistic ballpark figures for Nairobi/Kenya construction rates in KES per SQM (Standard finishes vs EPS panel construction savings), with clear disclaimers that final pricing requires a formal Bill of Quantities (BOQ) and structural drawings.
- Micro-interactions: Subtle hover states on cards, smooth accordion expansions on the services index, smooth transitions on the EPS comparison matrix, and clean slider feedback on the estimator.
- Responsiveness: Flawless layout across mobile (393px), tablet, and desktop (1280px+), adapting the generous whitespace gracefully on smaller viewports.

build a real working app, not a clickable prototype; the screen and kit files show layout, content and look (a wireframe's, structure only) and are never code to copy. The screens are the moments the user designed, not the whole product. Before building, walk through each flow as its user would and design what the pictures leave out, as a product designer would for this product: the steps a flow needs to finish and how the app responds to what the user does, including the moments its users will actually run into, like waiting on something or finding nothing yet. Add nothing a user of this product would never meet, and keep an app the user wants simple, simple. Never leave a step the product's core flows need as "coming soon", unless the brief says the user chose to. Where such a step needs an outside service, build every part up to it and say in your reply what's left to connect. Fill product gaps only, never a look the design set: an added step reuses the UI kit's tokens, chrome and parts and the nearest designed screen's layout, with no new visual direction. Look at every screen's picture before writing code; design.md says which picture or sheet holds each screen. Open the UI kit's shells and parts HTML for the header, tab bar, composer and components, not only its tokens. Use each finished screen's copy exactly as design.md lists it; never invent copy for one. A wireframe under design.md's Wireframes gives structure only: build it in the design's look, as design.md says. The screens' photos are placeholders for the mockups only: replace every photo design.md lists with the user's own upload for it, else as design.md says (a photo without people re-composed with imagegen--edit_image from it as a reference, a photo of people generated from its brief and never from the photo), and ship no set photo or its URL. For a design that came with no design.md, every photo on assets.lovable.dev or images.unsplash.com is a set photo: replace it with the user's own upload for it, else a new image generated for its slot, any person in it one who doesn't exist, never from the photo or a picture showing it. Build and check each screen at the canvas it was drawn at: phone 393×764, tablet landscape 1133×744, tablet portrait 744×1133, desktop 1280×832. After building, screenshot the app at those sizes and states, compare each finished screen with its picture, and fix every visual difference you didn't choose; check a wireframe's screen against its structure, never its grey look. End your reply with "Changed from the mockups": each deliberate change and why, and "Added beyond the mockups": each step, state or interaction you built that no screen shows.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fbac4b2b-b8ee-43b5-9981-da01c68e621b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
