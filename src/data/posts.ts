export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Date of the last real content change. Defaults to defaultPostUpdated. */
  updated?: string;
  image: string;
  imageAlt: string;
  serviceIssue: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

const defaultPostUpdated = "2026-12-22";

export function postUpdated(post: Post) {
  return post.updated ?? defaultPostUpdated;
}

export const posts: Post[] = [
  {
    slug: "cleveland-storm-damage-roof-what-to-do-first",
    title: "What to Do After Storm Damage Hits a Cleveland Roof",
    description:
      "A practical first-day checklist for Cleveland homeowners after wind, hail, or heavy rain damages a roof.",
    date: "2026-03-12",
    image: "/images/storm-lightning.jpg",
    imageAlt: "Lightning over a suburban house during a storm",
    serviceIssue: "Storm or wind damage",
    sections: [
      {
        heading: "Wait until it is safe to look",
        paragraphs: [
          "Northeast Ohio storms often arrive with straight-line wind, hail, and a fast burst of rain. After the weather passes, start from the ground and from inside the house. Wet shingles, downed lines, and hidden soft spots make a roof a poor place to climb without training.",
          "Walk the yard and look for shingle tabs, ridge pieces, or metal flashing. Inside, check ceilings, attic hatch areas, and the top of exterior walls for new stains or drips.",
        ],
      },
      {
        heading: "Document what you can see",
        paragraphs: [
          "Photos help whether you request a repair or talk with an insurer. Capture missing shingles, dented vents, granules at the downspout, and any interior stains. Write down the date and the rooms affected.",
        ],
        bullets: [
          "Take wide shots of each roof slope from the ground",
          "Photograph debris in the yard",
          "Note whether the leak happens only during wind-driven rain",
          "Keep receipts for tarps or temporary drying",
        ],
      },
      {
        heading: "Temporary protection is not the final repair",
        paragraphs: [
          "If water is entering, a tarp or interior containment can limit damage. The lasting fix still depends on finding the opening: lifted shingles, torn flashing, or a punctured pipe boot. A local inspection can separate storm damage from older wear.",
          "If you plan to file a claim, read your policy and ask your insurer what documentation they want. This site cannot decide coverage. It can help you request a roofing follow-up.",
        ],
      },
    ],
  },
  {
    slug: "ice-dams-cleveland-roofs",
    title: "Ice Dams on Cleveland Roofs: Causes, Warning Signs, and Next Steps",
    description:
      "Why ice dams form on Cleveland homes, what damage they cause, and what homeowners can do before and after a freeze.",
    date: "2026-01-18",
    image: "/images/ice-dam-house.jpg",
    imageAlt: "Brick house with snow on the roof and icicles at the eaves",
    serviceIssue: "Roof leak",
    sections: [
      {
        heading: "Why ice dams show up here",
        paragraphs: [
          "Cleveland winters combine snow, daytime melt, and overnight freezes. Heat escaping into the attic warms the roof deck. Snow melts, runs toward the colder eave, and refreezes. The ridge of ice then traps more water, which can back up under shingles.",
          "Houses with uneven attic insulation, blocked soffit vents, or lots of recessed lights are more likely to see this pattern.",
        ],
      },
      {
        heading: "Warning signs",
        paragraphs: [
          "Icicles alone do not prove a leak, but they often appear with ice at the gutter line. Inside, look for stains on exterior-wall ceilings, wet insulation near the eaves, or peeling paint after a thaw.",
        ],
        bullets: [
          "Thick ice along the gutters",
          "Water stains on upstairs ceilings near outside walls",
          "Frost or damp insulation in the attic eaves",
          "Gutters pulled loose by ice weight",
        ],
      },
      {
        heading: "What helps, and what to avoid",
        paragraphs: [
          "Keep gutters reasonably clear in late fall so meltwater has a path. Longer term, attic air sealing and ventilation matter more than chopping ice with a tool. Avoid climbing onto an icy roof.",
          "If water is already inside, request a leak inspection. The roof covering, ice-barrier details, and attic conditions may all be part of the fix.",
        ],
      },
    ],
  },
  {
    slug: "roof-replacement-cost-cleveland",
    title: "What Affects Roof Replacement Cost in Cleveland",
    description:
      "A homeowner guide to the factors that change roof replacement prices in Cleveland, without invented price quotes.",
    date: "2026-04-02",
    image: "/images/brick-suburban.jpg",
    imageAlt: "Two-story brick suburban house with a gray asphalt roof",
    serviceIssue: "Roof replacement estimate",
    sections: [
      {
        heading: "Price follows the house, not a single average",
        paragraphs: [
          "Online averages can be a starting point, but a Cleveland replacement quote depends on roof size, pitch, layers to tear off, decking repairs, and access. A simple ranch and a tall house with dormers are different jobs.",
          "This article does not publish a fake local price. Use it to understand the line items so estimates are easier to compare.",
        ],
      },
      {
        heading: "Line items that change the number",
        paragraphs: [
          "Ask each contractor to spell out materials and labor. The cheapest bid is hard to judge if one quote includes new flashing and the other reuses old metal.",
        ],
        bullets: [
          "Squares of roof area and waste factor",
          "Tear-off vs. overlay, and disposal",
          "Ice-and-water shield at eaves, valleys, and penetrations",
          "Chimney, wall, and pipe flashing",
          "Decking replacement if wood is soft",
          "Ventilation updates and permit fees",
        ],
      },
      {
        heading: "How to request a useful estimate",
        paragraphs: [
          "Share the ZIP code, approximate age of the roof if you know it, and whether you have active leaks. Photos of the house help. Then compare written scopes, not just the bottom line.",
          "If the roof still has life left, a repair estimate may be the better first request.",
        ],
      },
    ],
  },
  {
    slug: "signs-you-need-roof-repair-cleveland",
    title: "8 Signs Your Cleveland Home Needs a Roof Repair",
    description:
      "Common warning signs Cleveland homeowners can spot from the ground or attic before a small roof problem spreads.",
    date: "2026-05-09",
    image: "/images/damaged-roof.jpg",
    imageAlt: "Worn roof with missing shingles and exposed wood",
    serviceIssue: "Missing or damaged shingles",
    sections: [
      {
        heading: "Look from the ground first",
        paragraphs: [
          "You do not need to walk the roof to notice trouble. Binoculars and a slow walk around the house catch many issues after wind or a freeze-thaw week.",
        ],
        bullets: [
          "Missing, cracked, or curling shingles",
          "Bald spots where granules have worn away",
          "Shingle tabs in the yard or gutters",
          "Sagging areas along a slope",
          "Damaged or rusted flashing",
          "Daylight in the attic",
          "Ceiling stains after rain",
          "Moss or debris holding moisture on shaded slopes",
        ],
      },
      {
        heading: "Age is a clue, not a diagnosis",
        paragraphs: [
          "Many asphalt roofs last a couple of decades, but Cleveland weather can shorten that if ventilation is poor or flashing was never maintained. A 12-year-old roof with one leak may still be a repair. A 25-year-old roof with widespread curling may be a replacement conversation.",
        ],
      },
      {
        heading: "When to request help",
        paragraphs: [
          "If you see active leaking, soft decking, or storm damage, request an inspection rather than waiting for the next system to move through. Mention which signs you noticed so the follow-up starts in the right place.",
        ],
      },
    ],
  },
  {
    slug: "choosing-shingles-cleveland-weather",
    title: "How to Choose Shingles for Cleveland Weather",
    description:
      "Compare asphalt shingle types, warranties, and weather details that matter on Cleveland-area roofs.",
    date: "2026-06-14",
    image: "/images/roofer-shingles.jpg",
    imageAlt: "Roofer installing architectural shingles on a house",
    serviceIssue: "Roof replacement estimate",
    sections: [
      {
        heading: "Start with the roof you have",
        paragraphs: [
          "Most Greater Cleveland houses use asphalt shingles. The right product depends on slope, neighborhood appearance, budget, and how long you plan to stay. Tile and metal appear on some homes, but asphalt remains the common replacement path.",
        ],
      },
      {
        heading: "3-tab vs. architectural",
        paragraphs: [
          "3-tab shingles are thinner and more uniform. Architectural, or dimensional, shingles are thicker and usually handle wind better. Many replacement quotes now default to architectural products, but confirm the exact line and wind rating.",
        ],
        bullets: [
          "Ask for the manufacturer and product name",
          "Confirm wind rating and whether starter strip is included",
          "Ask how valleys and ridges will be finished",
          "Check color options against brick, siding, and trim",
        ],
      },
      {
        heading: "Installation details matter as much as the brand",
        paragraphs: [
          "A good shingle on a poorly flashed chimney will still leak. Ice-and-water protection at the eaves is especially relevant in Cleveland. Ventilation helps the roof deck dry and can affect warranty terms.",
          "Request samples or photos of the proposed shingle, and keep the written scope with your records.",
        ],
      },
    ],
  },
  {
    slug: "roof-insurance-claim-northeast-ohio",
    title: "Filing a Roof Insurance Claim After a Northeast Ohio Storm",
    description:
      "A homeowner overview of documenting roof storm damage and talking with an insurer. This is not legal or coverage advice.",
    date: "2026-07-21",
    image: "/images/storm-clouds-houses.jpg",
    imageAlt: "Dark storm clouds over houses with red roofs",
    serviceIssue: "Storm or wind damage",
    sections: [
      {
        heading: "This is a homeowner overview, not a coverage decision",
        paragraphs: [
          "Insurance policies differ. Deductibles, wind and hail language, and cosmetic-damage rules can change what happens after a storm. Read your policy and talk with your insurer or agent. Nothing here promises that a claim will be paid.",
        ],
      },
      {
        heading: "A practical sequence",
        paragraphs: [
          "Protect the house from further water entry if you can do so safely. Then document damage and contact your insurer promptly if you intend to file.",
        ],
        bullets: [
          "Photograph damage before temporary repairs if it is safe",
          "Make a list of rooms and belongings affected",
          "Ask the insurer how they want the claim submitted",
          "Keep a log of calls, names, and dates",
          "Get a written roofing scope before major work, unless emergency drying cannot wait",
        ],
      },
      {
        heading: "Where a roofing inspection fits",
        paragraphs: [
          "An inspection can describe what is damaged and what repair would involve. The insurer decides coverage. Be wary of anyone who asks you to sign over claim rights on the spot or who guarantees approval.",
          "If you want a local roofing follow-up, send the request form with your ZIP code and a short description of the storm damage.",
        ],
      },
    ],
  },
  {
    slug: "pitched-and-low-slope-roofs-cleveland",
    title: "Low-Slope Roofing in Cleveland: Materials, Leaks, and Repair",
    description:
      "What counts as a low-slope roof, which materials suit it, why it leaks, and when to repair or replace it on a Cleveland home.",
    date: "2026-08-04",
    updated: "2026-12-25",
    image: "/images/cleveland-carroll.jpg",
    imageAlt: "Brick house with a pitched asphalt roof on Carroll Avenue in Cleveland",
    serviceIssue: "Roof inspection",
    sections: [
      {
        heading: "What counts as a low-slope roof?",
        paragraphs: [
          "Roof pitch is written as inches of rise for every 12 inches of run. A roof that rises 3 inches or less over 12 inches (3:12) is commonly called low-slope. A steeper roof is called pitched or steep-slope. A roof that looks flat should still have a slight slope so water can reach a gutter or drain.",
          "Many Cleveland houses have both. Ohio City, Tremont, and older east-side streets have steep gables and dormers, often with a rear addition or porch at a much lower pitch. Suburban ranches and split-levels may have a low-slope porch or garage roof beside the main one.",
        ],
      },
      {
        heading: "Can you put shingles on a low-pitch roof?",
        paragraphs: [
          "Sometimes. Shingles shed water downhill, but they are not a waterproof sheet. When water moves slowly or backs up, it can get underneath them. The pitch decides what is suitable:",
        ],
        bullets: [
          "Below 2:12: standard asphalt shingles are not suitable, so the roof needs a low-slope material",
          "From 2:12 to 4:12: model building codes allow asphalt shingles with extra underlayment, but the shingle maker's instructions and local rules still apply",
          "4:12 and steeper: asphalt shingles with standard underlayment are the usual choice",
        ],
      },
      {
        heading: "Low-slope roofing materials",
        paragraphs: [
          "Low-slope roofs are usually covered with a membrane, which is a continuous sheet with sealed seams. The right one depends on the existing roof, foot traffic, nearby walls, and how the water drains.",
        ],
        bullets: [
          "EPDM: a rubber sheet, often black, and what many people mean by a rubber roof",
          "TPO and PVC: plastic sheets, often white, with seams that are usually welded with hot air",
          "Modified bitumen: asphalt-based rolls installed in overlapping layers",
          "Built-up roofing: layers of asphalt and felt, found on some older buildings",
        ],
      },
      {
        heading: "Why low-slope roofs leak in Cleveland",
        paragraphs: [
          "Water leaves a low-slope roof slowly, so a small opening stays wet for longer. Snow can also sit on it for days, then melt and refreeze around seams and drains. Most leaks start at an edge, a seam, or a joint rather than in the middle of the sheet.",
        ],
        bullets: [
          "Seams that have opened or lifted",
          "Loose metal at the roof edge",
          "Worn flashing where a porch or addition meets the house wall",
          "Clogged gutters or drains that hold water on the roof",
          "Ponding, which means water still standing about 48 hours after rain in drying weather",
          "Blisters, cracks, or punctures from branches and foot traffic",
        ],
      },
      {
        heading: "Repair or replace a low-slope roof?",
        paragraphs: [
          "A repair may be enough when the problem is one seam, one puncture, or a short run of flashing and the rest of the membrane is sound. Patches need to be compatible with the existing material. Ordinary roof cement is often a short-term fix and can damage some membranes.",
          "Replacement is more likely when leaks keep returning in different places, the layers under the membrane are wet, or the surface is cracked across a wide area. If water ponds in the same spot every time, ask whether the quote corrects the drainage. A new sheet over the same low spot will still hold water.",
        ],
      },
      {
        heading: "How pitched roofs behave differently",
        paragraphs: [
          "Steeper roofs usually shed snow and rain faster, but valleys, chimneys, and dormer walls still collect water. Wind can lift ridge caps. Ice dams form at the eaves even on steep roofs if attic heat is uneven.",
          "Where a pitched roof drains onto a low-slope one, the lower roof takes the runoff from both. That joint deserves a close look during any inspection.",
        ],
      },
      {
        heading: "What to include when you ask for help",
        paragraphs: [
          "Stay off the roof. A shingle crew and a low-slope crew do not always have the same skills, so these details help route the request.",
        ],
        bullets: [
          "Whether the leak is under a porch, an addition, or the main roof",
          "Any flat or nearly flat sections, and what they are covered with if you know",
          "Whether water stands on the roof after rain, if you can see it from a window",
          "The roof's approximate age and any past patches",
          "Photos of the house from the street",
        ],
      },
    ],
  },
  {
    slug: "fall-roof-inspection-before-cleveland-winter",
    title: "Why a Fall Roof Inspection Pays Off Before a Cleveland Winter",
    description:
      "What a fall roof inspection should cover in Cleveland, and why autumn is a practical time to catch small problems.",
    date: "2026-09-16",
    image: "/images/autumn-roof.jpg",
    imageAlt: "Autumn leaves collecting on a residential roof",
    serviceIssue: "Roof inspection",
    sections: [
      {
        heading: "Winter makes small openings expensive",
        paragraphs: [
          "Once snow and ice arrive, a minor flashing gap can leak for weeks. Fall is a better time to look: leaves are dropping, temperatures are milder, and repairs are easier to schedule than in January.",
        ],
      },
      {
        heading: "What a useful inspection covers",
        paragraphs: [
          "A seasonal inspection is the roofing equivalent of a maintenance visit. It should look beyond the middle of the slope.",
        ],
        bullets: [
          "Shingle condition, especially on south and west slopes",
          "Pipe boots, vents, and chimney flashing",
          "Valleys and roof-to-wall joints",
          "Gutters, downspouts, and fascia",
          "Attic ventilation and moisture clues",
        ],
      },
      {
        heading: "What you can do from the ground",
        paragraphs: [
          "Clean gutters if you can do it safely, trim branches that scrape the roof, and note any missing shingles after fall wind. Then request an inspection if the roof is older or you saw leaks last winter.",
        ],
      },
    ],
  },
  {
    slug: "gutters-downspouts-roof-leaks",
    title: "Gutters, Downspouts, and the Roof Leaks They Cause",
    description:
      "How clogged or loose gutters contribute to roof-edge leaks, fascia rot, and ice dams on Cleveland homes.",
    date: "2026-10-07",
    image: "/images/gutter-rain.jpg",
    imageAlt: "Rainwater pouring from a house gutter",
    serviceIssue: "Gutter problem",
    sections: [
      {
        heading: "The roof edge depends on drainage",
        paragraphs: [
          "Shingles shed water to the gutter. If the gutter is packed with leaves or pitched the wrong way, water spills behind the fascia or sits against the first course of shingles. In winter that overflow freezes.",
        ],
      },
      {
        heading: "Problems that look like roof leaks",
        paragraphs: [
          "A stain on an exterior wall or a wet basement rim joist is not always a hole in the field of the roof. Overflowing gutters can mimic a roof leak.",
        ],
        bullets: [
          "Waterfalls at corners during rain",
          "Peeling paint on fascia boards",
          "Soil erosion under a missing downspout",
          "Ice buildup where a downspout is clogged",
          "Sagging gutter runs pulling away from the house",
        ],
      },
      {
        heading: "When to include gutters in a roof request",
        paragraphs: [
          "If you are already asking about a leak or a replacement, mention gutter condition. New shingles will not solve a gutter that dumps water behind the drip edge. Cleveland's fall leaves make late-autumn cleaning especially useful.",
        ],
      },
    ],
  },
  {
    slug: "what-happens-during-roof-inspection",
    title: "What Happens During a Professional Roof Inspection",
    description:
      "A step-by-step look at a typical residential roof inspection so Cleveland homeowners know what to expect.",
    date: "2026-11-11",
    image: "/images/ladder-inspection.jpg",
    imageAlt: "Roofer climbing a ladder to inspect a home",
    serviceIssue: "Roof inspection",
    sections: [
      {
        heading: "Before anyone climbs",
        paragraphs: [
          "A good visit starts with questions: Where do you see water? How old is the roof? Has there been recent wind or ice? Clear access to the sides of the house and a safe ladder setup matter.",
        ],
      },
      {
        heading: "On the roof and in the attic",
        paragraphs: [
          "The inspector looks at shingles, flashing, penetrations, and drainage. If attic access is available and safe, they may check for daylight, wet insulation, and ventilation. Photos help you see what they saw.",
        ],
        bullets: [
          "Overall wear vs. isolated damage",
          "Condition of valleys and ridges",
          "Seal around vents and chimneys",
          "Gutter attachment and overflow signs",
          "Whether repair or replacement is the more practical next step",
        ],
      },
      {
        heading: "After the visit",
        paragraphs: [
          "Ask for a written summary and photos. If work is recommended, the scope should say what is included. You can request a follow-up through this site, then decide whether to hire anyone. There is no obligation created by sending the form.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
