export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  /** Second paragraph in the page hero. */
  heroText: string;
  image: string;
  imageAlt: string;
  formIssue: string;
  intro: string;
  bullets: string[];
  details: string[];
  /** Longer guidance shown below the overview. */
  sections?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    links?: { href: string; label: string }[];
  }[];
};

export const services: Service[] = [
  {
    slug: "roof-repair",
    title: "Roof Repair",
    eyebrow: "Fix leaks and damaged shingles",
    summary: "Request help for missing shingles, flashing leaks, and worn roof sections.",
    heroText:
      "Damage limited to one area, such as a few missing shingles or a single flashing leak, can often be repaired without replacing the whole roof. Tell us what you can see from the ground and whether water has come inside. A local roofing contractor can follow up about the cause, the repair, and a free estimate.",
    image: "/images/unsplash-roofer.jpg",
    imageAlt: "Roofer working on a residential shingle roof",
    formIssue: "Missing or damaged shingles",
    intro:
      "Cleveland roofs take wind, freeze-thaw cycles, and lake-effect snow. A small opening around a vent, chimney, or lifted shingle can turn into a ceiling stain after the next storm. Use this page to request a repair estimate.",
    bullets: [
      "Missing, cracked, or lifted shingles",
      "Flashing leaks at chimneys, walls, and vents",
      "Storm-loosened ridge caps",
      "Localized repairs when a full replacement is not needed",
    ],
    details: [
      "Start with photos from the ground if it is safe. Note where water shows up inside, because the entry point on the roof is often uphill from the stain.",
      "A repair visit usually checks the damaged area, nearby flashing, and whether the decking feels soft. If the roof is near the end of its service life, replacement may be the more practical quote.",
    ],
  },
  {
    slug: "roof-replacement",
    title: "Roof Replacement",
    eyebrow: "When repair is no longer enough",
    summary: "Compare replacement options for aging asphalt roofs across Greater Cleveland.",
    heroText:
      "Replacement is worth pricing when shingles are curling on several slopes, leaks keep coming back, or the roof is near the end of its service life. Share the roof's approximate age and any past repairs, if you know them. A local contractor can follow up about materials, scope, and a free estimate.",
    image: "/images/roof-replacement.jpg",
    imageAlt: "Roofer installing new shingles on a house roof",
    formIssue: "Roof replacement estimate",
    intro:
      "If shingles are curling across several slopes, granules are collecting in the gutters, or leaks keep returning, a replacement estimate is the clearer next step. Cleveland homes often have steep asphalt roofs, dormers, and older flashing details that affect price and timeline.",
    bullets: [
      "Tear-off and disposal considerations",
      "Architectural vs. 3-tab shingle options",
      "Ice-and-water protection at eaves and valleys",
      "Ventilation, flashing, and drip edge",
    ],
    details: [
      "Ask what is included: underlayment, ice barrier, flashing replacement, ventilation, and cleanup. Two quotes are easier to compare when the scope is written the same way.",
      "Permit rules vary by city. Cleveland, Lakewood, and other suburbs may each have their own inspection process.",
    ],
  },
  {
    slug: "storm-damage",
    title: "Storm Damage Roof Repair",
    eyebrow: "After wind, hail, or heavy rain",
    summary: "Get wind or hail damage checked after a Cleveland storm, then decide on a repair or an insurance claim.",
    heroText:
      "Stay off the roof and look from the ground for missing shingles, dented vents, and fallen branches. Photograph what you can see safely, and check ceilings for new stains. Tell us when the storm hit and what changed, so a local contractor can follow up about an inspection, temporary protection, or repairs.",
    image: "/images/storm-lightning.jpg",
    imageAlt: "Lightning over a suburban house during a storm",
    formIssue: "Storm or wind damage",
    intro:
      "Summer thunderstorms and winter wind can lift shingles, dent vents, and drive water under flashing. After the weather passes, look for granules in downspouts, missing tabs, and new ceiling stains. Avoid climbing a wet roof.",
    bullets: [
      "Wind-lifted or missing shingles",
      "Hail bruising and granule loss",
      "Emergency tarping questions",
      "Documentation for an insurance conversation",
    ],
    details: [
      "Photograph damage from the ground and keep receipts for temporary protection. If you plan to file a claim, your insurer will explain the process for your policy.",
      "A local inspection can separate cosmetic wear from damage that needs repair before the next rain.",
    ],
    sections: [
      {
        heading: "What wind damage looks like on a roof",
        paragraphs: [
          "Wind usually catches the edges first: the eaves, the ridge, and the corners. A shingle can lift, lose its seal, and settle back down, so the roof may look normal from the yard and still let water in later. Homes near Lake Erie, such as those in Lakewood, Euclid, and Rocky River, can take stronger wind off the water.",
        ],
        bullets: [
          "Shingles that are missing, creased, or flapping",
          "Ridge caps or metal edging out of line",
          "Shingle pieces or loose granules in the yard and gutters",
          "New ceiling stains after wind-driven rain",
        ],
      },
      {
        heading: "What hail damage looks like",
        paragraphs: [
          "Hail can knock granules off shingles and leave dark, bruised spots that are hard to see from the ground. Dents in gutters, downspouts, and metal vents are easier clues. If you find them, ask for the shingles to be checked too.",
        ],
      },
      {
        heading: "Repair or replacement after a storm?",
        paragraphs: [
          "A repair may be enough when damage is limited to a few shingles, one vent, or a short run of flashing. Replacement is more likely when several slopes are damaged or the shingles are too brittle to repair. Ask for photos of each slope and a written scope, so you can see what the recommendation is based on.",
        ],
      },
      {
        heading: "Wind damage and roof insurance claims",
        paragraphs: [
          "Homeowners policies often cover sudden wind and hail damage, but not ordinary wear. Coverage, deductibles, and deadlines depend on your policy, and your insurer makes the decision. Contact your insurer or agent promptly if you plan to file.",
        ],
        bullets: [
          "Write down the date of the storm and photograph the damage before any temporary repair, if it is safe",
          "Take reasonable steps to prevent more damage, and keep the receipts",
          "Ask whether you have a separate wind and hail deductible",
          "Ask whether the roof is covered at replacement cost or at its depreciated value",
          "Get more than one written estimate, and be wary of anyone who promises that a claim will be approved",
        ],
        links: [
          { href: "/blog/roof-insurance-claim-northeast-ohio", label: "Roof insurance claims in Northeast Ohio" },
          { href: "/blog/cleveland-storm-damage-roof-what-to-do-first", label: "First steps after storm damage" },
        ],
      },
    ],
  },
  {
    slug: "leak-repair",
    title: "Roof Leak Repair",
    eyebrow: "Stop water before it spreads",
    summary: "Trace ceiling stains, attic drips, and wall leaks back to the roof.",
    heroText:
      "The stain on your ceiling may be several feet from where water gets in. Worn flashing, cracked vent boots, damaged shingles, and ice dams are all common sources. Tell us which room is wet and whether it happens during rain, wind, or a thaw. A local contractor can follow up about finding the source and fixing it.",
    image: "/images/ceiling-stain.jpg",
    imageAlt: "Water stains spreading across a bedroom ceiling",
    formIssue: "Roof leak",
    intro:
      "A leak is not always directly above the stain. Water can travel along rafters, around a chimney, or from an ice dam at the eave. Tell us where you see water and when it appears.",
    bullets: [
      "Active drips during rain",
      "Attic moisture or wet insulation",
      "Stains around chimneys and skylights",
      "Ice-dam leaks at the eaves",
    ],
    details: [
      "Move valuables, catch dripping water, and avoid opening wet ceilings unless it is necessary for safety. Then request an inspection.",
      "Fixing the interior finish without fixing the roof usually means the stain returns.",
    ],
  },
  {
    slug: "roof-inspection",
    title: "Roof Inspection",
    eyebrow: "Seasonal roof checkups",
    summary: "Schedule a roof inspection before winter or after a major storm.",
    heroText:
      "Small problems like a lifted shingle or cracked flashing are hard to spot from the yard. An inspection can show whether to repair, monitor, or replace, before you spend money on the wrong fix. Tell us the roof's approximate age and anything that worries you, and a local contractor can follow up about timing.",
    image: "/images/ladder-inspection.jpg",
    imageAlt: "Roofer climbing a ladder to inspect a residential roof",
    formIssue: "Roof inspection",
    intro:
      "An inspection is the roofing version of a seasonal tune-up. It looks at shingles, flashing, penetrations, gutters, and attic clues so small issues can be handled before freeze-thaw weather.",
    bullets: [
      "Shingle condition and granule loss",
      "Flashing, vents, and chimney details",
      "Gutter overflow and drainage",
      "Attic ventilation and moisture signs",
    ],
    details: [
      "Fall is a practical time in Cleveland: leaves are coming down, and winter access is harder. Spring inspections catch ice-dam and wind damage.",
      "Ask for photos and a written summary so you can compare repair vs. replacement advice.",
    ],
  },
  {
    slug: "gutters",
    title: "Gutters and Drainage",
    eyebrow: "Keep water moving off the roof",
    summary: "Clogged or loose gutters can send water behind fascia and into the roof edge.",
    heroText:
      "Overflow during rain, sagging sections, and stained siding are signs that water is not draining where it should. Tell us where it spills over and whether you have noticed soft wood or ice along the roof edge. A local contractor can follow up about cleaning, repairs, or a closer look at the roof edge.",
    image: "/images/gutter-drips.jpg",
    imageAlt: "Rain dripping from a residential gutter",
    formIssue: "Gutter problem",
    intro:
      "Gutters are part of the roof system. When they clog with leaves or pull away from the fascia, water can rot the roof edge, stain siding, and freeze into ice dams.",
    bullets: [
      "Cleaning and downspout clogs",
      "Loose hangers and sagging runs",
      "Water dumping next to the foundation",
      "Gutter guards and seasonal maintenance",
    ],
    details: [
      "After a storm, check that downspouts discharge away from the house. Standing water at the foundation is a separate issue from a roof leak, but both start with drainage.",
      "If fascia boards are soft, mention that in your request so the visit can include the roof edge.",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
