import { whatsappIntentUrl, supportWhatsAppUrl } from "@/lib/site";

export const copy = {
  brand: "Udara",
  tagline: "We turn plastic waste into free clean water.",

  hero: {
    line1: "From plastic waste",
    line2: "to free clean water.",
    subtext:
      "Udara converts plastic waste to free clean drinking water across Africa, powered by sponsors, with 10% of profits going to the construction of water hubs in communities.",
    cta: "Sponsor a batch",
    ctaHref: whatsappIntentUrl(
      "Hi, I pressed Sponsor a batch. I want to sponsor a batch of Udara water.",
    ),
  },

  nav: {
    /** Desktop text links + mobile list links - hrefs match real section ids */
    links: [
      { label: "How Udara Works", href: "#how-it-works" },
      { label: "Work with us", href: "#work-with-udara" },
      { label: "Impact", href: "#impact" },
      { label: "Testimonials", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    /** Primary CTA - opens WhatsApp with a pre-filled join message */
    joinHref: whatsappIntentUrl(
      "Hi, I pressed Sponsor a batch. I want to sponsor a batch of Udara water.",
    ),
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },

  joinPrompt: {
    title: "Your money is leaking tonight.",
    body: "Late-night transfers, food runs, and “just this once” add up fast. Udara locks the door at 7PM and helps you keep what you meant to save.",
    primary: "Join Udara",
    secondary: "Not now",
  },

  trust: [
    { icon: "whatsapp", text: "Lives on WhatsApp. No new app" },
    { icon: "lock", text: "Hard lock from 7PM to morning" },
    { icon: "bank", text: "Powered by Rubies Microfinance Bank" },
    { icon: "naira", text: "Built for Nigerian money habits" },
    { icon: "shield", text: "Strict savings, not soft reminders" },
    { icon: "target", text: "Made for salary leaks and SAPA" },
  ],

  /** Organisations whose published research the model rests on (see /science). */
  scienceProof: {
    line: "Backed by science",
    labs: [
      { name: "University of Leeds", mark: "university-of-leeds" },
      { name: "World Health Organization", mark: "who" },
      { name: "UNICEF", mark: "unicef" },
      { name: "J-PAL", mark: "j-pal" },
      { name: "UC Berkeley", mark: "uc-berkeley" },
      { name: "OECD", mark: "oecd" },
      { name: "UNEP", mark: "unep" },
      { name: "The World Bank", mark: "world-bank" },
      { name: "Ellen MacArthur Foundation", mark: "ellen-macarthur" },
    ],
  },

  whyItWorks: {
    title: "Why It Works",
    lead: "Two problems. One big opportunity.",
    body: "Every day millions of Nigerians drink packaged water with questionable production hygiene.",
    body2:
      "At the same time, millions of plastic packagings are discarded in gutters, adding to Africa's growing waste problem.",
    question: "What if we connected the two?",
    contrast:
      "Udara creates a network where brands sponsor clean drinking water, plastic is recovered and recycled, and people get clean water for free.",
    closer: "Less waste. More water. More opportunity.",
  },

  /** Research-backed pillars - real authors, real papers */
  scienceBehind: {
    eyebrow: "The science behind Udara",
    headline: "The problems are measured. The fixes are tested.",
    support:
      "Udara joins two problems researchers have already sized up, plastic waste and unsafe drinking water, and answers them with approaches that field studies show work: make the good thing free, and catch the bottle where it is used.",
    pillars: [
      {
        label: "01",
        title: "Nigeria has one of the world’s biggest plastic problems",
        body: "The first global inventory of plastic pollution, published in Nature by researchers at the University of Leeds, puts Nigeria second in the world at about 3.5 million tonnes a year, behind only India, and names Lagos as a hotspot. The World Bank expects waste in Sub-Saharan Africa to nearly triple by 2050, in a region that collects less than half of it today.",
        udara:
          "Udara recovers the bottles it hands out, so they go back into the recycling chain instead of the gutter.",
        linkLabel: "Cottom, Cook & Velis, Nature (2024)",
        href: "https://doi.org/10.1038/s41586-024-07758-6",
        secondaryLinkLabel: "World Bank, What a Waste 2.0",
        secondaryHref: "https://www.worldbank.org/en/publication/what-a-waste",
      },
      {
        label: "02",
        title: "Most Nigerians still lack safe drinking water",
        body: "The WHO/UNICEF Joint Monitoring Programme, the official tracker for clean water worldwide, finds that only about 30% of people in Nigeria used a safely managed drinking water service in 2024.",
        udara:
          "Every Udara bottle holds licensed, NAFDAC-approved drinking water.",
        linkLabel: "WHO/UNICEF JMP, Progress on household drinking water (2025)",
        href: "https://washdata.org/reports/jmp-2025-wash-households",
        secondaryLinkLabel: "SDG 6 data for Nigeria",
        secondaryHref: "https://www.sdg6data.org/en/country-or-area/nigeria",
      },
      {
        label: "03",
        title: "Free gets used. Cheap gets skipped.",
        body: "J-PAL’s review of randomized trials found that even tiny fees collapse uptake: when a Kenyan deworming program started charging about 30 cents, take-up fell from 75% to 19%. In a separate set of trials, free chlorine at village water points got more than half of households treating their water, and they were still doing it 30 months later.",
        udara:
          "Sponsors pay for the batch, so drinkers pay nothing. No small fee stands between people and clean water.",
        linkLabel: "J-PAL, The Price is Wrong",
        href: "https://poverty-action.org/publication/price-wrong",
        secondaryLinkLabel: "Kremer, Miguel et al., chlorine dispensers in Kenya",
        secondaryHref: "https://poverty-action.org/chlorine-dispensers-safe-water-kenya",
      },
      {
        label: "04",
        title: "Bottles come back when there is a system to catch them",
        body: "The OECD reports that when Ecuador put a 2-cent deposit on PET bottles, recycling jumped from 30% to 80% within a year. UNEP notes that countries with bottle-return systems, like Germany and Sweden, collect 80 to 90% of bottles.",
        udara:
          "Udara collects empties where the water is handed out, so the bottle has somewhere to go the moment it is finished.",
        linkLabel: "OECD, Deposit refund schemes",
        href: "https://www.oecd.org/en/publications/ocean-policies_17318a16-en/deposit-refund-schemes_58baff8c-en.html",
        secondaryLinkLabel: "UNEP, how bottle deposits help beat plastic pollution",
        secondaryHref:
          "https://www.unep.org/news-and-stories/story/price-their-heads-how-bottle-deposits-help-beat-plastic-pollution",
      },
      {
        label: "05",
        title: "Plastic waste is value thrown away",
        body: "The Ellen MacArthur Foundation found that only 14% of plastic packaging is collected for recycling worldwide, and 95% of its material value, worth $80 to 120 billion a year, is lost after a single use.",
        udara:
          "Udara treats every bottle as a resource, and puts 10% of profits back into water and wifi hubs in communities.",
        linkLabel: "Ellen MacArthur Foundation, The New Plastics Economy",
        href: "https://www.ellenmacarthurfoundation.org/the-new-plastics-economy-rethinking-the-future-of-plastics",
        secondaryLinkLabel: "Background to the key statistics (PDF)",
        secondaryHref:
          "https://content.ellenmacarthurfoundation.org/m/8565e8d39101975/original/Rethinking-the-future-of-plastics-Background-to-key-statistics-from-the-report.pdf",
      },
    ],
    disclaimer:
      "These organisations have not endorsed or partnered with Udara. Their published research informs how the Udara model is designed.",
  },

  workWithUdara: {
    headline: "How can you work with Udara?",
    cards: [
      {
        label: "Host us",
        title: "Bring Udara to",
        titleLine2: "your people.",
        cta: "Host",
        photo: "/work-with/host.jpg",
        photoAlt: "A professional venue ready to host people",
        href: whatsappIntentUrl(
          "Hi, I pressed Host. I want to host Udara at my venue or event.",
        ),
      },
      {
        label: "Sponsor us",
        title: "Put your brand",
        titleLine2: "in their hands.",
        cta: "Sponsor",
        photo: "/work-with/sponsor.png",
        photoAlt: "Branded Udara water bottles with sponsor labels in people's hands",
        href: whatsappIntentUrl(
          "Hi, I pressed Sponsor. I want to sponsor a batch of Udara water.",
        ),
      },
    ],
  },

  impact: {
    headline: "ROI that actually",
    headlineLine2: "makes sense.",
    cta: "Sponsor a batch",
    ctaHref: whatsappIntentUrl(
      "Hi, I pressed Sponsor a batch. I want to sponsor a batch of Udara water.",
    ),
    inHand: {
      title: "30+ min in hand",
      body: "The bottle stays with them.",
    },
    recall: {
      title: "90% ad recall",
      body: "The brand stays in their head.",
    },
    vibe: {
      title: "100% positive vibe",
      body: "Water, not an interruption.",
    },
    photo: {
      src: "/impact/bottle.png",
      alt: "Sponsored Udara bottle with a Chowdeck label.",
    },
    openRate: {
      title: "100% open rate",
      body: "If they drink it, they see it.",
    },
    impressions: {
      title: "10× more impressions",
      body: "One bottle, many looks.",
    },
    roi: {
      title: "29% ROI",
      body: "Return on every batch.",
    },
    scan: {
      title: "1-3% scan rate",
      body: "QR codes people actually use.",
    },
    carbon: {
      title: "79% less CO₂e",
      body: "Recycled plastic, not virgin.",
    },
    children: {
      title: "70k+ children/year",
      body: "Water reaching kids, every year.",
    },
  },

  water: {
    eyebrow: "How clean is Udara water?",
    headline: "Clean water starts",
    headlineLine2: "with us.",
    lead: "We bottle licensed, NAFDAC-approved drinking water that meets the required standards for safety.",
    cards: [
      {
        icon: "water",
        title: "We bottle licensed water.",
        body: "The water we bottle is registered and licensed, with the required NAFDAC approvals and regulatory certifications for drinking water.",
        cta: "Sponsor a batch",
        href: whatsappIntentUrl(
          "Hi, I pressed Sponsor a batch. I want to sponsor a batch of Udara water.",
        ),
      },
      {
        icon: "registered",
        title: "Udara is registered.",
        body: "Udara is a formally registered Nigerian company, operating with the appropriate business and regulatory requirements. Registered with the Corporate Affairs Commission (CAC).",
        cta: "Learn More About Udara →",
        href: "/about",
      },
      {
        icon: "recycle",
        title: "Responsible recycling.",
        body: "The journey doesn’t end when the water is finished. We collect and recover plastic bottles so they can be processed and returned to the recycling chain instead of becoming waste.",
        cta: "See Our Recycling Process →",
        href: "#how-it-works",
        steps: ["Drink", "Collect", "Recycle", "Reuse"],
        closer: "Better water access. Better waste management.",
      },
    ],
  },

  howItWorks: {
    eyebrow: "How Udara Works",
    headline: "The Udara Cycle",
    headlineLine2: "from plastic to free water.",
    steps: [
      {
        n: "01",
        title: "Recover.",
        body: "We recover plastic that would otherwise become waste.",
        icon: "recover",
      },
      {
        n: "02",
        title: "Bottle.",
        body: "We bottle clean and safe drinking water.",
        icon: "bottle",
      },
      {
        n: "03",
        title: "Sponsor.",
        body: "Brands sponsor the water and put their message in people’s hands.",
        icon: "sponsor",
      },
      {
        n: "04",
        title: "Distribute.",
        body: "Free water at events, campuses, churches, workplaces and communities.",
        icon: "distribute",
      },
      {
        n: "05",
        title: "Reward.",
        body: "Each month one drinker gets a surprise: extra water, a frame, or rent.",
        icon: "reward",
      },
      {
        n: "06",
        title: "Give back.",
        body: "10% of profits funds water and wifi hubs across Africa.",
        icon: "giveback",
      },
    ],
  },

  faq: {
    headline: "FAQ",
    blurb:
      "Clear answers about Udara, how plastic becomes free clean water, how brands sponsor batches, and how you can host, donate, or join the network.",
    contactLabel: "Still have questions?",
    phone: "+234 707 706 9738",
    phoneNote: "WhatsApp support · Mon-Fri, 9AM-6PM WAT",
    items: [
      {
        question: "What is Udara?",
        answer:
          "Udara turns plastic waste into free clean drinking water across Africa. Brands sponsor the water, people drink it for free, plastic is recovered and recycled, and 10% of profits supports water and wifi hubs in communities.",
      },
      {
        question: "Is the water really free?",
        answer:
          "Yes. People do not pay at the point of drinking. Brands sponsor each batch and put their message directly in people’s hands, so the water can be given away at events, campuses, churches, workplaces, gyms and public spaces.",
      },
      {
        question: "How does the Udara Cycle work?",
        answer:
          "We recover plastic, bottle clean water, let brands sponsor the batch, distribute it where people already gather, reward drinkers, and give 10% of profits back to water and wifi hubs.",
      },
      {
        question: "How clean is Udara water?",
        answer:
          "We bottle licensed, NAFDAC-approved drinking water that meets the required standards for safety.",
      },
      {
        question: "Is Udara a registered company?",
        answer:
          "Yes. Udara is a formally registered Nigerian company with the Corporate Affairs Commission (CAC), operating with the appropriate business and regulatory requirements.",
      },
      {
        question: "How can I work with Udara?",
        answer:
          "You can host Udara at a venue, event, campus, workplace, church, gym or community; sponsor a batch of water; help us distribute; donate funds; or give large batches of plastic bottles for recycling. Message us on WhatsApp to start.",
      },
      {
        question: "What happens to the plastic bottles?",
        answer:
          "The journey does not end when the water is finished. We collect and recover bottles so they can be processed and returned to the recycling chain instead of becoming waste: drink, collect, recycle, reuse.",
      },
      {
        question: "Where does 10% of profits go?",
        answer:
          "10% of Udara’s profits supports construction of water and wifi hubs in African communities, and the Udara Inclusive Livelihoods Fund helps Nigerians with disabilities build sustainable livelihoods.",
      },
    ],
  },

  instantBlock: {
    eyebrow: "For investors",
    headline: "Invest in the future of free, clean water.",
    body: "Udara turns plastic waste into sponsored drinking water across Africa. People drink for free, bottles come back to recycling, and 10% of profits builds water hubs in communities. Back the network that makes that future scale.",
    cta: "Invest in Udara",
    ctaHref: whatsappIntentUrl(
      "Hi, I pressed Invest in Udara. I want to invest in the future of free, clean water.",
    ),
  },

  security: {
    headline: "How clean is",
    headlineLine2: "Udara water.",
    subhead:
      "We bottle licensed drinking water that meets the standard for safety.",
    cta: "Sponsor a batch",
    ctaHref: whatsappIntentUrl(
      "Hi, I pressed Sponsor a batch. I want to sponsor a batch of Udara water.",
    ),
    cards: [
      {
        title: "We bottle licensed water",
        body: "We bottle licensed water, with NAFDAC approvals for drinking water.",
        icon: "drop" as const,
      },
      {
        title: "Udara is registered",
        body: "Udara is CAC-registered, a formal Nigerian company.",
        icon: "registered" as const,
      },
      {
        title: "Responsible recycling",
        body: "We collect empty bottles and return them to recycling.",
        icon: "recycle" as const,
      },
    ],
  },

  closing: {
    headline: "Stop Negotiating with Your Financial Security",
    subtext:
      "Udara already knows what you want. Let it help you actually get there.",
    cta: "Join Udara",
  },

  footer: {
    brandLine: "From plastic waste to free table water.",
    brandCloser: "Free water. Less waste. More opportunity.",
    work: [
      { label: "Host Udara", href: whatsappIntentUrl("Hi, I pressed Host Udara. I want to host Udara at my venue or event.") },
      { label: "Sponsor Udara", href: whatsappIntentUrl("Hi, I pressed Sponsor Udara. I want to sponsor a batch of Udara water.") },
      { label: "Join the network", href: whatsappIntentUrl("Hi, I pressed Join the network. I want to work with Udara.") },
    ],
    support: [
      { label: "Donate", href: whatsappIntentUrl("Hi, I pressed Donate. I want to donate funds or support Udara.") },
      {
        label: "Give Plastic",
        href: whatsappIntentUrl("Hi, I pressed Give Plastic. I want to donate plastic bottles for recycling."),
      },
      { label: "Our Impact", href: "/#impact" },
    ],
    explore: [
      { label: "How Udara Works", href: "/#how-it-works" },
      { label: "Udara Impact", href: "/#impact" },
      { label: "Testimonials", href: "/#reviews" },
    ],
    contact: [
      { label: "WhatsApp", href: supportWhatsAppUrl },
      { label: "Email", href: "mailto:safayasamuelsikechukwu@gmail.com" },
      { label: "Instagram", href: "https://www.instagram.com/useudara" },
    ],
    product: [
      { label: "How Udara Works", href: "/#how-it-works" },
      { label: "Testimonials", href: "/#reviews" },
      { label: "Security", href: "/#water" },
      { label: "Science", href: "/science" },
      { label: "FAQ", href: "/#faq" },
      { label: "About", href: "/about" },
    ],
    company: [
      { label: "About", href: "/about" },
      { label: "Science", href: "/science" },
      { label: "Contact", href: "/#faq" },
    ],
    legal: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
    newsletter: {
      title: "Get early access updates",
      blurb: "Drop your email. We’ll tell you when Udara opens, and how to join first.",
      placeholder: "Enter your email",
      cta: "Subscribe",
      success: "You're on the list. We’ll be in touch.",
      error: "Please enter a valid email.",
    },
    social: [
      { label: "X", href: "https://x.com/useudara", icon: "x" },
      { label: "TikTok", href: "https://vt.tiktok.com/ZSbdo29QB/", icon: "tiktok" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/udara-tech/", icon: "linkedin" },
    ],
    poweredBy: "Registered with the Corporate Affairs Commission (CAC).",
    copyright: "© 2026 Udara. A Udara Technologies product.",
  },

  whatsappMock: {
    blockMessage: "It's 7:42PM. Transfers reopen at 6AM.",
  },
} as const;
