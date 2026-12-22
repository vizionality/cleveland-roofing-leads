export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  image: string;
  imageAlt: string;
  formIssue: string;
  intro: string;
  bullets: string[];
  details: string[];
};

export const services: Service[] = [
  {
    slug: "roof-repair",
    title: "Roof Repair",
    eyebrow: "Fix leaks and damaged shingles",
    summary: "Request help for missing shingles, flashing leaks, and worn roof sections.",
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
    title: "Storm and Leak Damage",
    eyebrow: "After wind, hail, or heavy rain",
    summary: "Get a roof checked after Cleveland storms, then decide on repair or a claim.",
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
  },
  {
    slug: "leak-repair",
    title: "Roof Leak Repair",
    eyebrow: "Stop water before it spreads",
    summary: "Trace ceiling stains, attic drips, and wall leaks back to the roof.",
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
