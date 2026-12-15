// Content for the /sunnies, /crm and /ragnarok case study pages.
// Each gallery item points at a feature by index, which drives the filter chips.

export const caseStudies = {
  sunnies: {
    slug: "sunnies",
    path: "/sunnies/",
    title: "Sunnies Studios",
    kind: "Shopify Plus Development",
    seoTitle: "Sunnies Studios — Shopify Plus Development Case Study",
    seoDescription:
      "How I helped scale Sunnies Studios’ Shopify Plus store with a prescription ordering flow, AR virtual try-on, API integrations and a product customiser.",
    summary:
      "The largest eyewear brand in the Philippines, with 60+ stores nationwide. I helped scale its Shopify Plus platform with prescription ordering, virtual try-on and a product customiser.",
    overview:
      "As senior developer I integrated fulfilment systems, handled high order volumes through webhooks, and built the customer-facing tools: virtual try-on, prescription workflows, wishlist, checkout extensions and advanced filtering.",
    meta: [
      { label: "Role", value: "Senior Shopify Developer" },
      { label: "Platform", value: "Shopify Plus" },
      { label: "Market", value: "Philippines · Global" },
    ],
    stack: ["Shopify Plus", "Liquid", "JavaScript", "Vanilla CSS", "Shopify API"],
    live: "https://sunniesstudios.com",
    cover: "/showcase/sunniesstudios.jpg",
    stats: [
      { value: "60+", label: "Store locations" },
      { value: "5+", label: "Major features" },
      { value: "Global", label: "Multi-country" },
      { value: "Plus", label: "Enterprise platform" },
    ],
    features: [
      {
        title: "Prescription flow",
        description:
          "A guided RX ordering flow for single vision, bifocal and progressive lenses, with validation, prescription capture and verification built into checkout.",
      },
      {
        title: "App integrations",
        description:
          "Rebuilt the Boost AI filter on product listings, optimised search, and wired Swym wishlist and Klaviyo newsletter through their APIs.",
      },
      {
        title: "Virtual try-on",
        description: "An AR try-on experience that lets customers see frames on their own face before buying.",
      },
      {
        title: "Flask customiser",
        description: "An interactive builder for choosing bottle, cap and boot, adding an engraving and sending it straight to the bag.",
      },
    ],
    gallery: [
      { src: "/gallery/1. Select your vision type.jpg", alt: "Prescription flow: choose a vision type", feature: 0 },
      { src: "/gallery/3. Single Vision - Sun + Screen - Past Rx 3.jpg", alt: "Single vision with a saved prescription", feature: 0 },
      { src: "/gallery/2. Non-Prescription - Tints Rx.jpg", alt: "Non-prescription tint options", feature: 0 },
      { src: "/gallery/4. Success.jpg", alt: "Added to cart confirmation", feature: 0 },
      { src: "/gallery/2. Single Vision - Select your lens upgrade - Tints Rx.jpg", alt: "Mobile: choose a lens upgrade", feature: 0 },
      { src: "/gallery/2. Single Vision - Tints Rx - Light - Onyx.jpg", alt: "Mobile: tint colour selection", feature: 0 },
      { src: "/gallery/2. Single Vision - Tints Rx.jpg", alt: "Mobile: tint options", feature: 0 },
      { src: "/gallery/klaviyo-signup.jpg", alt: "Klaviyo newsletter sign-up", feature: 1 },
      { src: "/gallery/swym-wishlist.jpg", alt: "Swym wishlist", feature: 1 },
      { src: "/gallery/opt-search-bar.jpg", alt: "Optimised search bar", feature: 1 },
      { src: "/gallery/product-listing.jpg", alt: "Optimised product listing with filters", feature: 1 },
      { src: "/gallery/swym-wishlist-added.jpg", alt: "Item added to wishlist", feature: 1 },
      { src: "/gallery/vto-spot.png", alt: "Virtual try-on entry point", feature: 2 },
      { src: "/gallery/vto-sample.mov", alt: "Virtual try-on demo", feature: 2, video: true },
      { src: "/gallery/vto-feature.mov", alt: "Virtual try-on walkthrough", feature: 2, video: true },
      { src: "/gallery/flask-build.jpg", alt: "Flask customiser: choose a bottle", feature: 3 },
      { src: "/gallery/flask-cap.jpg", alt: "Flask customiser: choose a cap", feature: 3 },
      { src: "/gallery/flask-boot.jpg", alt: "Flask customiser: choose a boot", feature: 3 },
      { src: "/gallery/flask-engrave.jpg", alt: "Flask customiser: add an engraving", feature: 3 },
      { src: "/gallery/flask-add.jpg", alt: "Custom flask added to bag", feature: 3 },
    ],
  },

  crm: {
    slug: "crm",
    path: "/crm/",
    title: "Remix CRM",
    kind: "Full-stack Development",
    seoTitle: "Remix CRM — Full-Stack CRM Web App Case Study",
    seoDescription:
      "How I built Remix CRM, a full-stack web app for managing clients, leads, teams and automated follow-ups, with PHP, Firebase and Tailwind CSS.",
    summary:
      "An internal CRM for managing clients, leads, teams and follow-ups — built to keep a growing agency organised.",
    overview:
      "Remix CRM brings the whole client relationship into one place: pipelines and client records, team assignments and performance, automated reminders, and a built-in email system with reusable templates.",
    meta: [
      { label: "Role", value: "Full-stack Developer" },
      { label: "Type", value: "Internal tool" },
      { label: "Modes", value: "Light & dark" },
    ],
    stack: ["PHP", "Firebase", "Tailwind CSS", "Material UI"],
    live: "https://remix-crm-eta.vercel.app/",
    cover: "/gallery/crm/remix-crm-dash.jpg",
    features: [
      {
        title: "Lead & client management",
        description: "Track leads, client communications and sales pipelines in one organised system.",
      },
      {
        title: "Team management",
        description: "Assign clients to employees and follow performance and productivity across the team.",
      },
      {
        title: "Workflow automation",
        description: "Automatic follow-ups, reminders, task assignments and notifications, so nothing slips.",
      },
      {
        title: "Email & templates",
        description: "A built-in mail system with customisable templates for follow-ups and announcements.",
      },
    ],
    gallery: [
      { src: "/gallery/crm/remix-crm-dash.jpg", alt: "CRM dashboard overview", feature: 0 },
      { src: "/gallery/crm/remix-crm-dark.jpg", alt: "Dashboard in dark mode", feature: 0 },
      { src: "/gallery/crm/remix-crm-client.jpg", alt: "Client management", feature: 0 },
      { src: "/gallery/crm/remix-crm-employee.jpg", alt: "Employee management", feature: 1 },
      { src: "/gallery/crm/remix-crm-employee-preview.jpg", alt: "Employee performance preview", feature: 1 },
      { src: "/gallery/crm/remix-crm-notes.jpg", alt: "Notes and activity tracking", feature: 2 },
      { src: "/gallery/crm/remix-crm-reminder.jpg", alt: "Reminders and notifications", feature: 2 },
      { src: "/gallery/crm/remix-crm-template-email.jpg", alt: "Email template builder", feature: 3 },
      { src: "/gallery/crm/remix-crm-mail-system.jpg", alt: "Email management system", feature: 3 },
    ],
  },

  ragnarok: {
    slug: "ragnarok",
    path: "/ragnarok/",
    title: "Remix Ragnarok Online",
    kind: "Game Development & Web Panel",
    seoTitle: "Remix Ragnarok Online — Game Server & Web Panel Case Study",
    seoDescription:
      "A custom Ragnarok Online private server on rAthena (C++) with a PHP web control panel, Linux VPS hosting and end-to-end server management.",
    summary:
      "A custom private server for the classic MMORPG, with a full web control panel — the project that started my career in tech.",
    overview:
      "I ran the whole lifecycle as a business: the C++ game server and its scripts, a PHP admin panel, Linux VPS hosting, domains, email and patch-note releases for the player community.",
    meta: [
      { label: "Role", value: "Founder & Server Developer" },
      { label: "Since", value: "2010" },
      { label: "Hosting", value: "Linux VPS · cPanel" },
    ],
    stack: ["C++ (rAthena)", "PHP", "Tailwind CSS", "MySQL", "VPS / cPanel"],
    cover: "/gallery/remixro/BG-1.jpg",
    features: [
      {
        title: "Game server",
        description: "A customised rAthena C++ core with new content and protection.",
        details: ["Custom mobs and NPC scripts", "Player data management", "Anti-cheat and security", "Events and custom quests"],
      },
      {
        title: "Web control panel",
        description: "A PHP admin panel with full control of the server.",
        details: ["Player account management", "Item mall and points", "Live server status", "Moderation and log viewer"],
      },
      {
        title: "VPS management",
        description: "Deployment and upkeep of the cloud server.",
        details: ["Linux setup and tuning", "Backup and recovery", "Network security", "Round-the-clock monitoring"],
      },
      {
        title: "Hosting & domains",
        description: "Everything around the game: web, mail and data.",
        details: ["Domain and DNS", "Email server", "MySQL databases", "SSL certificates"],
      },
    ],
    gallery: [
      { src: "/gallery/remixro/remixro.png", alt: "Remix Ragnarok Online website", feature: 1 },
      { src: "/gallery/remixro/14.png", alt: "Remix RO logo", feature: 0 },
      { src: "/gallery/remixro/loadingB.png", alt: "In-game loading screen", feature: 0 },
      { src: "/gallery/remixro/loadingC.png", alt: "In-game loading screen, alternate", feature: 0 },
    ],
  },
};

export const caseStudyOrder = ["crm", "sunnies", "ragnarok"];

export function nextCaseStudy(slug) {
  const i = caseStudyOrder.indexOf(slug);
  return caseStudies[caseStudyOrder[(i + 1) % caseStudyOrder.length]];
}

// Per-page metadata for a case study route.
export function caseStudyMetadata(slug) {
  const cs = caseStudies[slug];
  return {
    title: cs.seoTitle,
    description: cs.seoDescription,
    alternates: { canonical: cs.path },
    openGraph: {
      type: "article",
      url: cs.path,
      title: cs.seoTitle,
      description: cs.seoDescription,
      images: [{ url: cs.cover, alt: `${cs.title} preview` }],
    },
    twitter: { card: "summary_large_image", title: cs.seoTitle, description: cs.seoDescription, images: [cs.cover] },
  };
}
