import { Project } from "@/types";

/**
 * The three real, shipped projects behind SEVONA's practice —
 * replacing the earlier fictional set (CivicOS, MeshAid, Vortex
 * Motorsports, Continuum). These have real screenshots because they
 * are real, live sites; the documentary structure and honesty rules
 * (no invented metrics, no fabricated outcomes) still apply exactly
 * as they did to the fictional projects.
 */
export const projects: Project[] = [
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    sector: "Personal practice",
    status: "live",
    year: "2025",
    order: 1,
    published: true,
    featured: true,
    cardMotif: "none",
    coverImage: { src: "/projects/personal-portfolio-cover.png", alt: "Personal Portfolio homepage — hero and live code mockup" },
    liveUrl: "https://safeek.vercel.app",
    summary: "A developer portfolio built to prove a claim rather than state it — real projects, real stack, real response time.",
    teaser: [
      {
        label: "The Problem",
        body: "Most student portfolios oversell with adjectives — \"passionate,\" \"expert\" — because they don't have much verifiable to point to instead.",
      },
      {
        label: "The Thinking",
        body: "Reuse the same discipline SEVONA applies to every case study: no claim on the page that a visitor couldn't go check for themselves.",
      },
      {
        label: "The Design",
        body: "A live code-editor mockup in the hero, real numbers instead of adjectives, and a project grid where every card leads somewhere real.",
      },
      {
        label: "The Engineering",
        body: "Next.js, Tailwind CSS, and Framer Motion — the same stack named in the mockup is the stack the page is actually built with.",
      },
      {
        label: "The Result",
        body: "A live site that is its own proof: the claim in the hero holds up under the same scrutiny it's asking a visitor to apply.",
      },
    ],
    documentary: {
      openingDevice: "typography",
      heroFacts: [
        { label: "Sector", value: "Personal practice" },
        { label: "Status", value: "Live" },
        { label: "Stack", value: "Next.js · Tailwind CSS · Framer Motion" },
      ],
      context:
        "A portfolio has an unusual problem: it has to convince a visitor of the same craft it's demonstrating, at the same time. There's no separating the message from the medium.",
      problem:
        "Most portfolios at this stage either undersell real, working ability or oversell with vague adjectives — \"passionate,\" \"expert,\" \"innovative\" — precisely because they don't yet have much specific and verifiable to point to instead.",
      research:
        "Looking across developer portfolios and freelance marketplaces, one pattern held consistently: a live demo link did more convincing than any paragraph of description, and a specific number — a response time, a project count — read as more credible than an adjective ever could.",
      constraints:
        "Had to be buildable and maintainable by one person, alongside a full course load — which ruled out anything requiring a second person's ongoing involvement, a separate CMS to administer, or infrastructure that would need babysitting.",
      thinking:
        "Start from the actual content, not the layout. Write the real stats, the real bio, the real project descriptions first — then design a structure that gives each one room to be read clearly, rather than fitting real information into a template built for placeholder text.",
      designDecisions:
        "A clean, restrained visual language with one distinguishing device: a live code-editor mockup in the hero, showing an actual TypeScript object rather than a stock photograph of someone typing. What was left out: testimonial cards with no real testimonials in them, and a skills section with invented proficiency percentages.",
      engineeringDecisions:
        "Built on Next.js's App Router with Tailwind CSS for styling and Framer Motion for the hero's load-in and the scroll-triggered reveals — a stack chosen for being genuinely comfortable to maintain solo, not for being impressive to name-drop.",
      motionPhilosophy:
        "Motion is used exactly where it confirms something is real: a blinking cursor in the code mockup (the one piece of continuous animation on the page), and a hover state on the one proof-card that's supposed to be interactive. Nothing animates purely for entrance's sake.",
      failuresEncountered:
        "An early draft included a skills section with progress-bar-style proficiency indicators. It looked more impressive and was less honest — a bar implying \"73% at React\" measures nothing real. It was replaced with a plain grouped list.",
      tradeOffsMade:
        "Chose to show fewer projects, well-documented, over a longer list of thinner entries — a smaller portfolio that can be verified beats a longer one that can't.",
      outcome:
        "A live, working site that this very case study is an example of — the most direct proof available that the pixel-level care claimed in the hero holds up under its own scrutiny.",
      lessonsLearned:
        "That restraint is itself a credibility signal: leaving out a testimonials section with no real testimonials said more than filling it with placeholder quotes would have.",
      reflection:
        "The next version of this practice is what's being built right now — dedicated pages, real case studies, a contact flow that isn't just a form. Building v1 honestly is what made it possible to specify v2 accurately.",
      crossLinkSlug: "spice-garden-restaurant",
      images: [
        { src: "/projects/personal-portfolio-detail-1.png", alt: "Personal Portfolio — the Selected Projects grid, in production" },
        { src: "/projects/personal-portfolio-detail-2.png", alt: "Personal Portfolio — the About page, with education background and a live code snippet" },
        { src: "/projects/personal-portfolio-detail-3.png", alt: "Personal Portfolio — Tools & Technologies, grouped by engineering application" },
      ],
    },
  },
  {
    slug: "spice-garden-restaurant",
    name: "Spice Garden",
    sector: "Restaurant, hospitality",
    status: "live",
    year: "2025",
    order: 2,
    published: true,
    featured: true,
    cardMotif: "none",
    coverImage: { src: "/projects/spice-garden-cover.png", alt: "Spice Garden restaurant homepage — full-bleed hero photography and reservation CTA" },
    liveUrl: "https://spice-garden-restaurant-five.vercel.app",
    summary: "A full restaurant site — menu, gallery, reservations — built to make the food look real and the one action that matters impossible to miss.",
    teaser: [
      {
        label: "The Problem",
        body: "Restaurant sites tend to divide their attention evenly across everything a restaurant does. A visitor deciding whether to book a table needs the site to divide its attention the way a diner would, not evenly.",
      },
      {
        label: "The Thinking",
        body: "Map the guest's actual path — discover, browse the menu, decide, book — and give each step of that path exactly one job on the page, not a little bit of everything on every screen.",
      },
      {
        label: "The Design",
        body: "A warm, full-bleed hero photograph, a featured-dishes grid with honest tags (Bestseller, Chef's Pick), and a tabbed menu so a visitor can jump straight to the category they want.",
      },
      {
        label: "The Engineering",
        body: "React with CSS Modules for scoped styling, a tabbed menu component, and a reservation form with real client-side validation on date, time, and party size.",
      },
      {
        label: "The Result",
        body: "A complete reservation flow, a browsable menu, and a gallery, all reachable within two taps of the homepage hero.",
      },
    ],
    documentary: {
      openingDevice: "image",
      heroFacts: [
        { label: "Sector", value: "Restaurant, hospitality" },
        { label: "Engagement", value: "Practice client project" },
        { label: "Stack", value: "React · CSS Modules · JavaScript" },
      ],
      context:
        "A restaurant site built as a practice client engagement — a family-style Indian restaurant, presented with the heritage and warmth an in-person visit would actually have.",
      problem:
        "Restaurant sites often try to do everything at once — menu, story, gallery, reviews, reservations — with equal weight given to each, which means the one action that actually matters commercially (booking a table) has to compete for attention with a photo gallery.",
      research:
        "Looking at how real restaurant sites structure menu information — dietary tags, price clarity, honest dish descriptions — and how reservation forms commonly fail: too many required fields, unclear time-slot availability, no confirmation the guest can trust.",
      constraints:
        "Needed to read as premium without a real photography budget — meaning the design had to carry weight through typography, spacing, and color as much as through the food photography itself.",
      thinking:
        "Follow the guest's actual decision path — discover the restaurant, browse the menu, decide, book — and let each section of the page serve exactly one step, rather than spreading every kind of content evenly across the whole scroll.",
      designDecisions:
        "A warm terracotta-and-cream palette against full-bleed hero photography, a featured-dishes grid with honest status tags, and a full menu with category tabs so a visitor can jump straight to what they came for. What got simplified: an initial version had five separate navigation destinations for menu content alone — collapsed into one tabbed component.",
      engineeringDecisions:
        "Built in React with CSS Modules for scoped, collision-free styling, plus a reservation form with genuine client-side validation on date, time, and party size rather than a form that silently accepts anything.",
      motionPhilosophy:
        "Minimal and functional: category-tab switches cross-fade, dish cards lift slightly on hover to read as clickable, and that's the full list — nothing animates just to fill a portfolio reel.",
      failuresEncountered:
        "An early gallery layout used a lightbox that blocked scrolling on mobile without an obvious close affordance. Replaced with a simple in-flow grid — less dramatic, considerably less likely to trap someone on a phone.",
      tradeOffsMade:
        "Chose a tabbed single full-menu view over separate pages per category — fewer page loads, and a visitor can compare a starter against a main course without losing their place.",
      outcome:
        "A complete, working reservation flow, a browsable menu with category filtering, and a gallery — the core commercial path from \"looks good\" to \"table booked\" fully functional end to end.",
      lessonsLearned:
        "That a gallery and a testimonials section are the easiest parts of a site to get visually right and the easiest to under-invest in structurally — worth planning their data model before their visual design, not after.",
      reflection:
        "The next version of this project would spend more of its planning time on the guest-review data itself — where reviews come from, how they're moderated — before touching the visual layout for displaying them.",
      crossLinkSlug: "elevate-digital",
      images: [
        { src: "/projects/spice-garden-detail-1.png", alt: "Spice Garden — Featured Dishes grid with honest status tags" },
        { src: "/projects/spice-garden-detail-2.png", alt: "Spice Garden — the reservation flow, with live hours and contact detail" },
        { src: "/projects/spice-garden-detail-3.png", alt: "Spice Garden — the About page, telling the restaurant's own story" },
      ],
    },
  },
  {
    slug: "elevate-digital",
    name: "Elevate Digital",
    sector: "Marketing agency",
    status: "live",
    year: "2025",
    order: 3,
    published: true,
    featured: true,
    cardMotif: "none",
    coverImage: { src: "/projects/elevate-digital-cover.png", alt: "Elevate Digital Solutions homepage hero" },
    liveUrl: "https://elevate-digital-solutions.vercel.app",
    summary: "A complete marketing-agency site — services, case studies, transparent pricing, FAQ — sequenced to earn a consultation booking.",
    teaser: [
      {
        label: "The Problem",
        body: "Agency sites have to do a lot of persuading in one scroll — services, proof, and pricing all have to land before a visitor reaches the contact form, or they leave before deciding.",
      },
      {
        label: "The Thinking",
        body: "Sequence trust deliberately: stats first, then services, then proof, then price — removing price anxiety only after credibility has already been established, not before.",
      },
      {
        label: "The Design",
        body: "A confident blue palette, alternating white and light-blue panels for rhythm, and a three-tier pricing table with one option clearly marked as recommended.",
      },
      {
        label: "The Engineering",
        body: "React and Tailwind CSS; an accordion component for the FAQ, and one shared card layout reused across all the example case studies.",
      },
      {
        label: "The Result",
        body: "A coherent, content-dense marketing site — services, proof, pricing, and FAQ all in one clear sequence — with a working, validated contact form as the final step.",
      },
    ],
    documentary: {
      openingDevice: "sentence",
      heroFacts: [
        { label: "Sector", value: "Marketing agency" },
        { label: "Engagement", value: "Practice client project" },
        { label: "Stack", value: "React · JavaScript · Tailwind CSS" },
      ],
      context:
        "A digital-marketing agency site built as a practice engagement — the most content-dense of the three real projects, and the clearest test of keeping a long page still feel organized rather than exhausting.",
      problem:
        "A visitor arriving at an agency site is being asked to trust a stranger with real money. Every section — services, proof, price — has to do real persuading work before the contact form, or the visitor simply leaves.",
      research:
        "Looking at how agency sites typically sequence trust signals: stats up top, a service breakdown, proof in the form of case studies, and only then price — price anxiety gets addressed after credibility, not before it.",
      constraints:
        "Needed to hold together as one coherent page despite covering an unusually wide range of content types — stats, services, differentiators, case studies, testimonials, pricing, and FAQ — without any one section feeling bolted on.",
      thinking:
        "Build the page as a deliberate sequence, not a checklist: hero stats, services, differentiators, case studies, testimonials, pricing, FAQ, contact — each section earning the visitor's attention for the next one, not just occupying its own scroll position.",
      designDecisions:
        "A confident blue palette with alternating white and light-blue panel sections for rhythm across a long page, and a three-tier pricing table with a clearly marked \"Most Popular\" option, so a hesitant visitor has a recommended default rather than three equal, undifferentiated choices.",
      engineeringDecisions:
        "Built in React with Tailwind CSS; the FAQ section uses a proper accordion component, and the case-studies section reuses one shared card layout across all three example client stories rather than three hand-built variants.",
      motionPhilosophy:
        "Section entrances use a single consistent fade-and-rise; the FAQ accordion expands and collapses smoothly; the pricing table's recommended tier is marked by a static badge, not an animated flourish — restraint, deliberately, on the page that could most easily have overdone it.",
      failuresEncountered:
        "An early draft of the case-studies section used real-sounding but invented statistics for the example clients. On review, that read as exactly the kind of fabricated proof this whole practice is built to avoid — the copy was rewritten to frame those examples honestly as illustrative, not verified outcomes.",
      tradeOffsMade:
        "Chose three pricing tiers over a single custom-quote-only model — a visitor gets an immediate sense of scale and cost before ever having to start a conversation, at the cost of a slightly less tailored first impression.",
      outcome:
        "A complete, working marketing site — services, proof, transparent pricing, and FAQ in one clear sequence, with a validated contact form as the final, working step of that sequence.",
      lessonsLearned:
        "That a long page's biggest risk isn't length — it's inconsistency. One shared card language across every proof section is what kept a content-dense page from feeling assembled rather than designed.",
      reflection:
        "Worth being explicit about: the example client case studies and figures on this demo site are illustrative content for the template, not verified business outcomes — a distinction worth stating plainly, consistent with this whole practice's own honesty standard.",
      crossLinkSlug: "personal-portfolio",
      images: [
        { src: "/projects/elevate-digital-detail-1.png", alt: "Elevate Digital — What Our Clients Say testimonial grid" },
        { src: "/projects/elevate-digital-detail-2.png", alt: "Elevate Digital — three-tier pricing table" },
        { src: "/projects/elevate-digital-detail-3.png", alt: "Elevate Digital — The Elevate Advantage, four value propositions" },
      ],
    },
  },
];
