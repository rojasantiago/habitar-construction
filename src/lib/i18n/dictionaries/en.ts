import type { Dictionary } from "../types";

/**
 * English mirror of fr.ts. Same rule applies: nothing is claimed here that
 * cannot be verified. The licence carries general-contractor subclasses 1.2
 * and 1.3 but not 1.1.1 or 1.1.2, and the company is not GCR-accredited, so
 * the site offers no new residential construction.
 */
const en: Dictionary = {
  meta: {
    titleSuffix: "Habitar Construction",
    defaultDescription:
      "Habitar Construction — a general contractor in Greater Montreal: project management, turnkey commercial construction, residential and commercial renovation. A family company since 2018, RBQ licence 5763-1392-01.",
  },
  nav: {
    home: "Home",
    services: "Services",
    projects: "Our work",
    about: "About",
    contact: "Contact",
    getQuote: "Free estimate",
  },
  footer: {
    tagline:
      "A general contractor for your residential renovations and commercial projects, from the first meeting to the handover of the keys.",
    ctaTitle: "Questions about your project? Let's talk.",
    servicesTitle: "Services",
    companyTitle: "Company",
    contactTitle: "Contact",
    hours: "Business hours",
    hoursValue: "Mon – Fri: 7:00 AM – 5:00 PM",
    rights: "All rights reserved.",
  },
  common: {
    phone: "(514) 655-2458",
    email: "habitar.construction@gmail.com",
    region: "Greater Montreal and surrounding areas",
    addressLine: "7146 Pie-IX Blvd, Montreal, Quebec H2A 2G4",
    ctaPrimary: "Request an estimate",
    ctaSecondary: "See our services",
    readMore: "Learn more",
    viewAll: "View all services",
    rbqLicense: "RBQ licence: 5763-1392-01",
  },
  home: {
    heroEyebrow: "General contractor — residential & commercial",
    heroTitle: "Your project, delivered",
    heroHighlight: "as promised.",
    heroSubtitle:
      "A written schedule, a clear estimate from the start, and a team that coordinates every trade from beginning to end. You always know where your job stands.",
    heroCtaPrimary: "Request a free estimate",
    heroCtaSecondary: "See our services",
    heroTrust: "RBQ licence 5763-1392-01 · General contractor · Family company since 2018",
    trustBadges: [
      "RBQ licence 5763-1392-01",
      "General contractor",
      "Family company since 2018",
      "Project management",
      "Turnkey commercial construction",
      "Residential and commercial renovation",
      "Recommended by word of mouth",
      "Free estimate",
      "Answered within 24 hours",
    ],
    badgeValue: "2018",
    badgeLabel: "in business since",
    // The four stages of a job, in words a homeowner recognizes.
    stats: [
      { value: "Site", label: "excavation, grading and foundation" },
      { value: "Structure", label: "framing, roofing and concrete works" },
      { value: "Envelope", label: "insulation, cladding, doors and windows" },
      { value: "Finishing", label: "tile, cabinets, countertops and touch-ups" },
    ],
    servicesEyebrow: "What we offer",
    servicesTitle: "Complete services, one team",
    servicesSubtitle:
      "From project management to turnkey construction, we coordinate every step to spare you the headaches.",
    whyEyebrow: "Why Habitar",
    whyTitle: "A reliable partner from the first shovel to the handover of the keys",
    whySubtitle:
      "Most jobs go wrong at the seams: between the excavator and the concrete crew, between the roofer and the finisher. As general contractor, we coordinate every trade — the seam stops being your problem.",
    whyItems: [
      {
        title: "A family company",
        description:
          "Founded in 2018 and built without a single advertisement: every client came on another's recommendation. That is demanding, because a reputation built that way is lost on one badly run job.",
      },
      {
        title: "A crew behind your project",
        description:
          "Our crews and our trades work under one coordination, and you have a single contact who knows the whole file. You don't referee between trades and you don't explain your project three times.",
      },
      {
        title: "An estimate we explain",
        description:
          "A firm written estimate, which we take the time to walk you through before you sign. What is included and what is not is set out in black and white, and any addition goes through a signed change order before the work starts — never discovered on the final invoice.",
      },
      {
        title: "A site kept properly",
        description:
          "The premises are protected before we start, tidied at the end of each day, and left clean at the end. You are often living in the house while the work goes on: we don't forget it.",
      },
    ],
    processEyebrow: "How we work",
    processTitle: "Four steps, no surprises",
    processSteps: [
      {
        title: "Site visit",
        description:
          "We walk the space, listen to what you want, and note what has to be done. Free, with no commitment.",
      },
      {
        title: "Estimate",
        description:
          "A clear estimate, which we go through with you. We walk every element together — the work included, the work that is not, the schedule — so nothing is left vague.",
      },
      {
        title: "Construction",
        description:
          "Regular meetings, with you and with the trades alike, keep everyone at the same point: what is done, what is coming, and what needs deciding. You don't chase the information — it reaches you.",
      },
      {
        title: "Handover",
        description:
          "Handover comes after you have walked the finished work. Visits are planned throughout the job, so you have watched it take shape — at the end we walk it once more, or as many times as you like. We correct whatever needs correcting, and the project is handed over when you are satisfied with it.",
      },
    ],
    featuredEyebrow: "Our work",
    featuredTitle: "Recent projects",
    featuredSubtitle: "A look at the projects we've delivered.",
    featuredCta: "See all our work",
    testimonialsEyebrow: "Testimonials",
    testimonialsTitle: "What our clients say",
    // Intentionally empty. The section stays hidden until a real client has
    // agreed to be quoted and named.
    testimonials: [],
    ctaTitle: "Ready to start your project?",
    ctaSubtitle:
      "Get a free, no-obligation estimate. We answer every request within 24 hours.",
  },
  services: {
    heroEyebrow: "Our services",
    heroTitle: "A general contractor for every stage of your project",
    heroSubtitle:
      "Whether you need a project managed, a commercial space built or a renovation, Habitar Construction coordinates every trade under one roof.",
    list: [
      {
        title: "Project management",
        description:
          "We take charge of your project's schedule, permits, professionals and trades, so it moves forward without unpleasant surprises and you never have to chase the information.",
        points: [
          "Planning and estimating",
          "Help with municipal permits",
          "Coordination of professionals and trades",
          "Schedule follow-up and regular meetings",
        ],
        imageId: "photo-1503387762-592deb58ef4e",
      },
      {
        title: "Turnkey commercial construction",
        description:
          "Working from your professionals' plans, we build your commercial building or space through to the handover of the keys: one contract, and one team that coordinates every trade.",
        points: [
          "Commercial buildings",
          "Commercial space fit-outs",
          "Additions",
          "One contract, one team from start to finish",
        ],
        imageId: "photo-1541888946425-d81bb19240f5",
      },
      {
        title: "Residential and commercial renovation",
        description:
          "From reworking an interior through to starting over from the existing structure. We scale the work to what you are after and to what the building allows.",
        points: [
          "Kitchens, bathrooms and basements",
          "Major renovations and complete conversions",
          "Reworking commercial spaces",
          "Insulation, soundproofing, doors and windows",
        ],
        imageId: "photo-1600607687939-ce8a6c25118c",
      },
    ],
    ctaTitle: "Have a project in mind?",
    ctaSubtitle:
      "Let's talk. We'll assess your project and propose a solution that fits your budget.",
  },
  projects: {
    heroEyebrow: "Our work",
    heroTitle: "Our projects",
    heroSubtitle:
      "A few of the projects we have delivered. We add to this as we go — the photograph tends to come second to the work.",
    filterAll: "All",
    // Our own job-site photographs only. No stock imagery here.
    items: [
      {
        title: "Bathroom rebuilt from scratch",
        category: "Renovation",
        location: "Montreal",
        description:
          "Full strip-out, new glass shower with a pebble base, ceramic walls and floor, vanity and ventilation. The room was rebuilt from the floor to the ceiling.",
        beforeImageId: "/realisations/salle-de-bain-avant.jpg",
        imageId: "/realisations/salle-de-bain-apres.jpg",
      },
      {
        title: "Corridor floors in a residential building",
        category: "Renovation",
        location: "Nuns' Island, Montreal",
        description:
          "Large-format ceramic laid in a chevron pattern through the corridors, with custom borders and diamond inlays. A pattern like that forgives no rough cut.",
        imageId: "/realisations/planchers-ids-1.jpg",
      },
      {
        title: "Extending a basement entrance",
        category: "Structure",
        location: "Montreal",
        description:
          "Excavation alongside the existing foundation, formwork and new poured concrete walls, waterproofing, then the slab. The kind of work nobody sees once the ground is backfilled.",
        imageId: "/realisations/sous-sol-1.jpg",
      },
    ],
    beforeLabel: "Before",
    afterLabel: "After",
    emptyTitle: "Few photos, plenty of job sites",
    emptyBody:
      "Habitar was built on word of mouth. For years our energy went into the result and the client's satisfaction rather than our own shop window — so we have collected finished job sites a good deal faster than photographs. We're catching up, and this page will fill. In the meantime, call us: we'll gladly talk you through projects comparable to yours.",
    ctaTitle: "Your project could be next",
    ctaSubtitle: "Let's discuss your vision and see how we can build it.",
  },
  about: {
    heroEyebrow: "About",
    heroTitle: "A family company",
    heroSubtitle:
      "Founded in 2018 by a tradesman, built without a single advertisement, and taken over today by the next generation — same crew, same standards.",
    storyTitle: "Our story",
    storyParagraphs: [
      "Habitar Construction is a family company. It was built by a tradesman with more than fifteen years on job sites who, for years, did all of it himself: the estimating, the work, the follow-up with clients.",
      "The company has been registered since April 2018 and has never advertised. Every new client came on the recommendation of an earlier one, which remains the one form of marketing you cannot buy. Our energy went into the result and the client's satisfaction rather than our own shop window — which is why we have more finished job sites behind us than photographs of them.",
      "Today the next generation has stepped in. Site management has passed to a construction project manager trained on large Montreal job sites, while the founder stays in the background to advise. That is what lets Habitar act as a general contractor and take on more ambitious work than before, with the same standards on the build.",
      "What a project manager brings is how the site is kept: a written schedule, regular meetings with you and with the trades, and every trade moving forward under one coordination.",
      "The company is incorporated as 9377-7720 Québec inc. and holds RBQ licence 5763-1392-01, which includes the general contractor subclasses.",
    ],
    badgeValue: "2018",
    badgeLabel: "in business since",
    licenceEyebrow: "Verifiable",
    licenceTitle: "Our licence",
    licenceSubtitle:
      "A construction company has to be licensed by the Régie du bâtiment du Québec. Our licence includes the general contractor subclasses. Here is our number — it is public, and nothing stops you from checking it before you trust us with anything.",
    licenceNote:
      "Look it up in the Régie du bâtiment du Québec's register of licence holders. We are also on the Quebec enterprise register under number 1173640773, since 30 April 2018.",
    licenceItems: [],
    valuesTitle: "What we hold to",
    values: [
      {
        title: "Say what is",
        description:
          "An honest estimate, even when the number disappoints. A surprise discussed with you before going any further, not discovered on the final invoice.",
      },
      {
        title: "Write down what we say",
        description:
          "Price, schedule and scope are written before work begins. Any change goes through a signed change order.",
      },
      {
        title: "Own the seams",
        description:
          "What costs a client most is whatever falls between two trades. As general contractor, we coordinate both sides of every seam, so that gap does not exist.",
      },
      {
        title: "Stay reachable",
        description:
          "A team that knows your whole file. You never explain your project twice.",
      },
    ],
    statsTitle: "The four stages of a job",
    stats: [
      { value: "Site", label: "excavation, grading and foundation" },
      { value: "Structure", label: "framing, roofing and concrete works" },
      { value: "Envelope", label: "insulation, cladding, doors and windows" },
      { value: "Finishing", label: "tile, cabinets, countertops and touch-ups" },
    ],
    ctaTitle: "Want to work with us?",
    ctaSubtitle: "Get in touch to discuss your next project.",
  },
  contact: {
    heroEyebrow: "Contact us",
    heroTitle: "Let's talk about your project",
    heroSubtitle:
      "Fill in the form below or reach us directly. We answer every request within 24 hours.",
    formTitle: "Request an estimate",
    formFields: {
      name: "Full name",
      email: "Email",
      phone: "Phone",
      projectType: "Project type",
      message: "Describe your project",
      submit: "Send request",
      submitting: "Opening your email app...",
      success:
        "Your email app is opening with the request already written — all you have to do is send it.",
      successHint: "Nothing opened? Write or call us directly:",
      emailSubject: "Estimate request — Habitar Construction",
    },
    projectTypes: [
      "Project management",
      "Turnkey commercial construction",
      "Commercial space fit-out",
      "Residential renovation",
      "Commercial renovation",
      "Addition",
      "Other",
    ],
    infoTitle: "Our details",
    infoPhone: "Phone",
    infoEmail: "Email",
    infoRegion: "Service area",
    infoHours: "Business hours",
  },
};

export default en;
