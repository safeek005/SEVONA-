import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "voxxer-motorsports",
    name: "Voxxer Motorsports",
    sector: "Automotive performance & workshop",
    websiteType: "Online Store & Workshop Platform",
    kindLabel: "Client Project",
    status: "live",
    statusLabel: "Client Project · Maintenance",
    statusNote:
      "The public domain currently shows a maintenance screen while storefront updates are rolled out. This case study documents the platform SEVONA built.",
    year: "2026",
    order: 1,
    published: true,
    featured: true,
    cardMotif: "none",
    coverImage: {
      src: "/projects/voxxer-cover.webp",
      alt: "Voxxer Motorsports hero showcase — matte grey performance coupe in a dark studio bay",
      caption: "Voxxer Motorsports brand and performance vehicle hero imagery.",
    },
    liveUrl: "https://www.voxxermotorsports.in/",
    stack: ["TanStack Start", "React", "Tailwind CSS", "Drizzle ORM", "Neon PostgreSQL", "Razorpay"],
    deliverables: [
      "Performance parts storefront",
      "Vehicle fitment selector",
      "Workshop services pages",
      "Cart & Razorpay checkout",
      "Admin CMS & stock tools",
    ],
    summary:
      "Client ecommerce storefront and workshop platform for performance parts, vehicle-fitment discovery, and custom installation bookings.",
    teaser: [
      {
        label: "What it is",
        body: "An online storefront and workshop service hub for Voxxer Motorsports, an automotive upgrades business supplying performance parts alongside in-house installation.",
      },
      {
        label: "What it needed",
        body: "Car owners needed a reliable way to check part compatibility by vehicle make, model, and year—while also booking workshop services like lighting retrofits, audio tuning, and suspension setups.",
      },
      {
        label: "What SEVONA built",
        body: "A dark-mode automotive storefront with a three-step Shop By Vehicle finder, category and brand filtering, product detail pages, Razorpay checkout, and dedicated workshop service pages with direct WhatsApp enquiry.",
      },
    ],
    documentary: {
      openingDevice: "image",
      heroFacts: [
        { label: "Project Type", value: "Client Project · Ecommerce" },
        { label: "Website Focus", value: "Parts Store & Workshop" },
        { label: "Core Stack", value: "React · TanStack · PostgreSQL · Razorpay" },
      ],
      whatItIs:
        "Voxxer Motorsports is an automotive performance parts retailer and custom installation workshop. The platform brings their parts catalog—featuring brands such as BMC high-flow air filters and Xenplus LED headlights and laser fog projectors—together with their hands-on installation services.",
      whatItNeeded:
        "Buying automotive parts online is frustrating when buyers cannot tell whether a component fits their car. Voxxer Motorsports needed one cohesive site where drivers could filter by vehicle make, model, and year, compare lighting and performance parts cleanly, complete orders online, or reach the workshop team for custom retrofits and audio builds.",
      whatWeBuilt:
        "SEVONA designed and engineered a full-stack storefront with a Shop By Vehicle selector, structured category navigation (Lighting, Fog, Air Filters, Interior, Exterior), variant pricing and stock tracking, cart drawer and Razorpay payment integration, order tracking, plus an admin dashboard for managing inventory, campaigns, and homepage sections.",
      designDecisions:
        "High-contrast charcoal surfaces paired with motorsport red and restrained gold accents keep product imagery legible and the primary shopping actions unmistakable. Workshop services—LED projector retrofits, custom upholstery, Android cockpit upgrades, DSP audio, suspension, and aero kits—live in dedicated scannable sections with direct WhatsApp consultation links.",
      engineeringDecisions:
        "Built on TanStack Start and React with TypeScript, Drizzle ORM backed by Neon PostgreSQL, and Razorpay webhook handling. The storefront separates catalog browsing, vehicle fitment rules, and admin stock controls so the Voxxer team can update products and homepage campaigns without developer intervention.",
      tradeOffsMade:
        "Combining a full ecommerce catalog with a multi-category workshop showcase meant keeping navigation tight and moving deep filters into a dedicated shop view, rather than crowding the homepage with every SKU.",
      outcome:
        "A unified commerce and workshop platform covering product discovery, vehicle compatibility, online payments, and installation enquiries—documented here so the work remains easy to evaluate even during live maintenance updates.",
      outcomeLabel: "Current Status",
      reflection:
        "Good automotive ecommerce removes guesswork before checkout—starting with fitment clarity and a direct line to the workshop when a build needs human advice.",
      crossLinkSlug: "the-magazine-co",
      images: [
        {
          src: "/projects/voxxer-detail-1.webp",
          alt: "Voxxer Motorsports workshop installation photography featuring a grey performance coupe",
          caption: "Workshop installation and custom stance photography used across service pages.",
        },
        {
          src: "/projects/voxxer-detail-2.webp",
          alt: "Voxxer Motorsports LED projector and headlight retrofit product lighting visual",
          caption: "High-lumen LED and projector lighting department showcase.",
        },
        {
          src: "/projects/voxxer-detail-3.webp",
          alt: "Voxxer Motorsports carbon diffuser and exhaust performance parts visual",
          caption: "Performance hardware and aero exterior category showcase.",
        },
      ],
    },
  },
  {
    slug: "the-magazine-co",
    name: "The Magazine Co.",
    sector: "Personalized print & gifting",
    websiteType: "Custom Storefront",
    kindLabel: "Client Project",
    status: "live",
    statusLabel: "Client Project · Live",
    year: "2026",
    order: 2,
    published: true,
    featured: true,
    cardMotif: "none",
    coverImage: {
      src: "/projects/magazine-cover.webp",
      alt: "The Magazine Co. homepage showing the headline 'Turn Your Memories Into a Magazine' and printed edition previews",
      caption: "Homepage hero with clear gift proposition and interactive edition previews.",
    },
    liveUrl: "https://mazine-tan.vercel.app/",
    stack: ["Next.js", "React", "Tailwind CSS", "Interactive Preview Studio"],
    deliverables: [
      "Editorial brand storefront",
      "Interactive edition previews",
      "Multi-occasion catalog",
      "Page-length pricing & cart",
    ],
    summary:
      "Client storefront turning customer photos and stories into custom art-directed, 200 GSM archival printed magazines.",
    teaser: [
      {
        label: "What it is",
        body: "A personalized printed-magazine storefront where gift givers turn camera-roll photos, inside jokes, and letters into custom-bound keepsake publications.",
      },
      {
        label: "What it needed",
        body: "First-time visitors had to grasp what a custom magazine actually looks and feels like, choose an occasion easily, and customize page length without getting lost in a complicated design tool.",
      },
      {
        label: "What SEVONA built",
        body: "An editorial storefront with tactile photography, interactive preview editions, a three-step creation journey, occasion cards, and clear 12-to-24-page pricing tiers connected to an interactive builder and cart.",
      },
    ],
    documentary: {
      openingDevice: "image",
      heroFacts: [
        { label: "Project Type", value: "Client Project · Live" },
        { label: "Website Focus", value: "Personalized Print Ecommerce" },
        { label: "Key Flow", value: "Edition Picker · Page Tiers · Cart" },
      ],
      whatItIs:
        "The Magazine Co. transforms personal photos, notes, and milestone stories into physical printed magazines on 200 GSM matte archival paper with layflat thread binding. Rather than selling generic photo books, the brand positions each order like a bespoke editorial issue.",
      whatItNeeded:
        "Shoppers buying a personalized gift need two things immediately: proof that the finished print looks refined rather than homemade, and a simple path to start customizing—whether they want to lay out pages themselves or hand photos to an editorial team.",
      whatWeBuilt:
        "SEVONA created a warm, print-inspired storefront structured around clear storytelling: an immediate hero with real magazine spread previews, a 'How It Works' three-step breakdown, curated occasion editions (Birthday, Anniversary, Couple, Friendship, Travel), tactile paper-quality highlights, and transparent 12, 16, 20, and 24-page pricing tiers.",
      designDecisions:
        "Warm ivory paper tones, deep burgundy accents, and editorial serif headings mirror the look of an independent print publication. Real overhead spread photographs sit front and center so visitors can inspect paper texture, typography, and binding before clicking 'Create Your Magazine'.",
      engineeringDecisions:
        "Structured around modular edition data, interactive preview cards, and a step-by-step customization workflow that lets customers select an edition, choose self-design or done-for-you editorial layout, pick page length, and add directly to the slide-out cart.",
      tradeOffsMade:
        "Instead of dropping every visitor straight into a heavy blank canvas editor, the storefront earns clarity first—explaining print specs, showing finished spreads, and letting buyers pick an occasion before entering customization.",
      outcome:
        "A live, approachable personalized-gifting storefront that pairs print-magazine warmth with clear ecommerce structure from landing to cart.",
      outcomeLabel: "Live Outcome",
      reflection:
        "When a product is emotional and custom-made, clarity in pricing and physical craft details does far more selling than flashy effects.",
      crossLinkSlug: "maison",
      images: [
        {
          src: "/projects/magazine-detail-1.webp",
          alt: "The Magazine Co. editorial positioning section — 'Digital chats vanish. A printed magazine lasts a lifetime.'",
          caption: "Brand positioning and three-step creation overview.",
        },
        {
          src: "/projects/magazine-detail-2.webp",
          alt: "The Magazine Co. curated editions grid showing Friendship and Travel Editions with pricing",
          caption: "Occasion-based editions with real physical magazine photography.",
        },
        {
          src: "/projects/magazine-detail-3.webp",
          alt: "The Magazine Co. 12 to 24 page length pricing tiers from ₹549 to ₹1,099",
          caption: "Transparent page-count pricing tiers and clear inclusions.",
        },
      ],
    },
  },
  {
    slug: "maison",
    name: "MAISON",
    sector: "Contemporary fashion",
    websiteType: "Fashion Ecommerce Demo",
    kindLabel: "Demo / Concept",
    status: "concept",
    statusLabel: "Demo / Concept · Live",
    statusNote:
      "Fictional luxury fashion storefront demo created by SEVONA to demonstrate editorial merchandising, filtering, and lookbook pacing.",
    year: "2026",
    order: 3,
    published: true,
    featured: true,
    cardMotif: "none",
    coverImage: {
      src: "/projects/maison-cover.webp",
      alt: "MAISON fashion ecommerce concept homepage — 'The Art of Quiet Luxury' Autumn/Winter 2026 hero",
      caption: "Editorial full-bleed hero with collection rail and direct shop entry.",
    },
    liveUrl: "https://maison-three-beta.vercel.app/",
    stack: ["Next.js", "React", "Tailwind CSS", "Responsive Merchandising UI"],
    deliverables: [
      "Concept fashion storefront",
      "Category & filterable catalog",
      "Editorial lookbook & heritage pages",
      "Quick-add & wishlist flows",
    ],
    summary:
      "Fictional luxury fashion ecommerce concept demonstrating editorial lookbook pacing, clean product filtering, and mobile-ready merchandising.",
    teaser: [
      {
        label: "What it is",
        body: "A complete concept storefront for a fictional contemporary fashion label (MAISON), labeled transparently as a SEVONA demo across its own navigation and concierge button.",
      },
      {
        label: "What it explores",
        body: "How an online clothing brand can balance atmospheric editorial campaigns with fast, practical shopping—clean category tabs, size/color filters, and quick-add product cards.",
      },
      {
        label: "What SEVONA built",
        body: "Multi-page storefront architecture covering Home, Shop All, New Arrivals, Women, Men, Streetwear, Accessories, Collections, Heritage, Lookbook, and Wishlist.",
      },
    ],
    documentary: {
      openingDevice: "image",
      heroFacts: [
        { label: "Project Type", value: "Demo / Concept · Live" },
        { label: "Website Focus", value: "Editorial Fashion Ecommerce" },
        { label: "Pages Built", value: "Home · Shop · Lookbook · Heritage" },
      ],
      whatItIs:
        "MAISON is a fictional contemporary fashion brand created by SEVONA as an interactive ecommerce demonstration. Every demo cue—including the vertical rail label ('SEVONA DEMO') and concierge button ('CONCIERGE (DEMO)')—is kept explicit so visitors know it is a concept build.",
      whatItNeeded:
        "Fashion websites often swing between two extremes: slow editorial lookbooks where you cannot find the buy button, or sterile grids with zero brand atmosphere. This concept set out to combine both cleanly.",
      whatWeBuilt:
        "A cohesive multi-route storefront featuring Collection IV hero storytelling, a New Arrivals carousel with color swatches and quick-add buttons, four category cards (Women, Men, Streetwear, Accessories), a filterable Shop All archive by category, size, color, and price, plus Heritage and Lookbook editorial pages.",
      designDecisions:
        "Restrained warm-stone backgrounds, sharp hairline dividers, crisp editorial serif display titles paired with uppercase tracked metadata, and uncluttered 3:4 garment frames let photography carry the brand without visual noise.",
      engineeringDecisions:
        "Organized with reusable product cards, client-side filtering across 36 catalog pieces by category, size, color, and sort order, and dedicated collection routes so each merchandising view remains fast and linkable.",
      tradeOffsMade:
        "Because this is a studio demonstration rather than a live retail merchant, checkout and concierge actions operate as demo flows rather than processing real payments.",
      outcome:
        "A live, browsable fashion ecommerce reference showing prospective retail clients exactly how editorial brand storytelling and clean catalog usability fit together.",
      outcomeLabel: "Demo Purpose",
      reflection:
        "Building real interactive concept demos lets business owners click through a working storefront rather than imagining how their catalog might feel.",
      crossLinkSlug: "frame-and-forever",
      images: [
        {
          src: "/projects/maison-detail-1.webp",
          alt: "MAISON New Arrivals four-column product grid with color swatches and INR pricing",
          caption: "New Arrivals product shelf with color swatches and quick-add actions.",
        },
        {
          src: "/projects/maison-detail-2.webp",
          alt: "MAISON Shop by Category tiles and split campaign editorial section 'Defined by the Details'",
          caption: "Category cards paired with full-width editorial split storytelling.",
        },
        {
          src: "/projects/maison-detail-3.webp",
          alt: "MAISON Shop All catalog page with category, size, colour, and price filters",
          caption: "Filterable Shop All catalog across Women, Men, Streetwear, and Accessories.",
        },
      ],
    },
  },
  {
    slug: "frame-and-forever",
    name: "Frame & Forever",
    sector: "Wedding photography & cinema",
    websiteType: "Photography Showcase Demo",
    kindLabel: "Demo / Concept",
    status: "concept",
    statusLabel: "Demo / Concept · Showcase",
    statusNote:
      "Studio concept website using fictional studio details and sample booking workflows (not a paid client deployment).",
    year: "2026",
    order: 4,
    published: true,
    featured: true,
    cardMotif: "none",
    coverImage: {
      src: "/projects/photography-cover.webp",
      alt: "Frame & Forever wedding photography showcase demo hero — Udaipur courtyard portrait",
      caption: "Opening full-bleed portfolio frame for the Udaipur & Mumbai studio concept.",
    },
    liveUrl: "https://photography-eight-chi.vercel.app/",
    stack: ["Next.js", "React", "Tailwind CSS", "Story Journal Routing"],
    deliverables: [
      "Full-bleed portfolio hero",
      "Curated 7-frame exhibition strip",
      "Individual story journal routes",
      "Sample enquiry workflow",
    ],
    summary:
      "Editorial wedding photography and cinema demo website featuring couple story journals, calm full-bleed pacing, and a sample booking flow.",
    teaser: [
      {
        label: "What it is",
        body: "A photography portfolio demo website ('Frame & Forever') built by SEVONA with fictional studio details to demonstrate how creative studios can present multi-day commissions online.",
      },
      {
        label: "What it explores",
        body: "How to pace large photo galleries into quiet narrative scenes—moving from a single opening frame into curated story journals rather than crowded thumbnail grids.",
      },
      {
        label: "Demo scope",
        body: "Live as an interactive concept showcase: core story routes and gallery layouts are browsable, while contact details and the enquiry form remain sample workflows.",
      },
    ],
    documentary: {
      openingDevice: "image",
      heroFacts: [
        { label: "Project Type", value: "Demo / Concept · Showcase" },
        { label: "Website Focus", value: "Photography Portfolio Demo" },
        { label: "Current State", value: "Live Demo · Sample Content" },
      ],
      whatItIs:
        "Frame & Forever is an editorial wedding photography and cinema demo website built by SEVONA. It uses a fictional studio identity (based in Udaipur and Mumbai) to demonstrate visual pacing, typography, and story-journal navigation for photography and creative businesses.",
      whatItNeeded:
        "Photographers and creative studios need a site where full-bleed imagery feels intimate and calm, visitors can open complete multi-photo story journals easily, and prospective clients have a clear enquiry flow tailored to event dates and locations.",
      whatWeBuilt:
        "A dark-canvas portfolio layout with an opening hero frame, numbered visual scenes, a seven-frame exhibition sequence linking into six sample couple collections, individual story journal pages (such as Udaipur and Jaipur celebrations), and an event-specific sample enquiry form.",
      designDecisions:
        "Deep obsidian backgrounds and warm editorial serif titles allow richly colored Indian wedding photography and gold/crimson tones to stand out without bright UI chrome competing around the edges.",
      engineeringDecisions:
        "Built with dedicated dynamic story routes (/stories/[slug]) so each sample celebration loads its own narrative, pull quote, and numbered gallery sequence cleanly.",
      tradeOffsMade:
        "As a studio concept demo rather than a paid commission, image payloads and booking submission remain framed for demonstration rather than connected to a live studio inbox.",
      outcome:
        "A live, inspectable portfolio demo showing creative businesses how SEVONA approaches visual pacing and story-led layouts.",
      outcomeLabel: "Demo Purpose",
      reflection:
        "Visual portfolios only feel effortless when heavy photography is balanced with fast mobile delivery—something we actively tune before taking any showcase into production.",
      crossLinkSlug: "voxxer-motorsports",
      images: [
        {
          src: "/projects/photography-detail-1.webp",
          alt: "Frame & Forever Scene 01 — 'Where light meets devotion' Lake Pichola Udaipur frame",
          caption: "Scene-by-scene storytelling section with muted typography over photography.",
        },
        {
          src: "/projects/photography-detail-2.webp",
          alt: "Frame & Forever Scene 02 — 'Heirloom weight, held lightly' three-photo detail composition",
          caption: "Asymmetric multi-frame detail composition highlighting bridal craftsmanship.",
        },
        {
          src: "/projects/photography-detail-3.webp",
          alt: "Frame & Forever individual story journal page for Aarav & Meera in Udaipur",
          caption: "Dedicated story journal route (/stories/udaipur-royal-wedding) with narrative framing.",
        },
      ],
    },
  },
];
