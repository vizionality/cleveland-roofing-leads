export type FaqItem = { q: string; a: string };

export const homeFaqs: FaqItem[] = [
  {
    q: "What does Cleveland Home Roofing do?",
    a: "Cleveland Home Roofing is a request desk for Cleveland homeowners. You describe a roof problem, and the request can be shared with a local roofing contractor for follow-up about repair, replacement, leaks, storm damage, inspections, or gutters. Sending the form does not hire a contractor.",
  },
  {
    q: "How do I know if I need a roof repair or a roof replacement?",
    a: "A repair is often enough when damage is isolated, such as a few missing shingles or one flashing leak. Replacement is more likely when shingles are curling across several slopes, leaks keep returning, or the roof is near the end of its service life. An inspection is the practical way to tell.",
  },
  {
    q: "What should I do after a Cleveland storm damages my roof?",
    a: "Stay off a wet roof. From the ground, look for missing shingles, debris, and new ceiling stains, then photograph what you can see safely. Use the form to request a storm-damage follow-up. If you may file an insurance claim, your insurer decides coverage.",
  },
  {
    q: "What is an ice dam, and why do they happen in Cleveland?",
    a: "An ice dam is a ridge of ice at the roof edge that traps melting snow. In Cleveland, attic heat can melt snow higher on the roof; the water refreezes at the colder eave and can back up under shingles. Icicles alone do not prove a leak, but ceiling stains near outside walls after a thaw are a warning sign.",
  },
  {
    q: "Which Cleveland-area communities can request service?",
    a: "Requests are set up for Cleveland and nearby communities such as Lakewood, Parma, Cleveland Heights, Shaker Heights, Euclid, and other Greater Cleveland ZIP codes. Include your ZIP so the request can be matched locally.",
  },
  {
    q: "How do I request a roofing estimate?",
    a: "Fill out the form on this page. Share your name, phone, ZIP code, and what is happening with the roof. There is no obligation to hire anyone after you request a callback.",
  },
  {
    q: "When is a good time for a roof inspection in Cleveland?",
    a: "Fall is practical because leaves are coming down and winter access is harder. Spring inspections can catch ice-dam and wind damage from the cold months. Request an inspection sooner if you have an active leak or recent storm damage.",
  },
  {
    q: "Is there any obligation after I request a quote?",
    a: "No. Requesting a callback does not obligate you to hire a contractor or accept a proposal.",
  },
];

export const servicesIndexFaqs: FaqItem[] = [
  {
    q: "Which Cleveland roofing service should I request first?",
    a: "Start with the problem you can see. Missing or lifted shingles usually fit roof repair. A ceiling stain or drip fits leak repair. Wind or hail damage fits storm follow-up. An aging roof with widespread wear may need a replacement estimate. If you are unsure, request an inspection and describe what you noticed.",
  },
  {
    q: "Can one request cover more than one roofing service?",
    a: "Yes. Many Cleveland homes need more than one look, such as storm damage plus gutter overflow, or a leak plus an inspection. Use the form and list each issue. A local follow-up can sort which work belongs together.",
  },
  {
    q: "Do I need a roof inspection before I ask for a repair?",
    a: "Not always. If the damage is obvious and limited, a repair request is reasonable. An inspection helps when leaks keep returning, the roof is older, or you cannot tell whether the next step is repair or replacement.",
  },
  {
    q: "Are gutters part of Cleveland roofing services?",
    a: "Yes. Clogged or loose gutters can send water behind the fascia and make a roof-edge problem look like a field leak. Include gutter overflow, ice at the eaves, or downspout issues when you send a request.",
  },
  {
    q: "What should I include when I request a roofing service?",
    a: "Include your name, phone, ZIP code, and what is happening. Note whether the problem started after wind, hail, heavy rain, or a freeze. Ground-level photos help if you can take them safely. Stay off the roof.",
  },
  {
    q: "Does sending a services request hire a contractor?",
    a: "No. Cleveland Home Roofing collects the request so a local roofing contact can follow up. Sending the form does not hire anyone, set a price, or create an obligation.",
  },
];

export const serviceFaqs: Record<string, FaqItem[]> = {
  "roof-repair": [
    {
      q: "What roof problems can often be repaired instead of replaced?",
      a: "Isolated missing, cracked, or lifted shingles, a single flashing leak, and storm-loosened ridge caps can often be repaired when the rest of the roof still has useful life. Widespread curling or repeated leaks may point to replacement.",
    },
    {
      q: "Why do Cleveland roofs need repairs after winter?",
      a: "Freeze-thaw cycles, wind, and lake-effect snow can lift shingles and open gaps around vents, chimneys, and walls. A small opening can show up later as a ceiling stain after rain or a thaw.",
    },
    {
      q: "Should I climb on the roof to check damage?",
      a: "No. Look from the ground and from inside the house if it is safe. Wet shingles, ice, and hidden soft spots make climbing dangerous without training.",
    },
    {
      q: "What should I include in a roof repair request?",
      a: "Include your ZIP code, where you see water or damage, and whether the problem started after wind, hail, or a freeze. Ground-level photos help if you can take them safely.",
    },
  ],
  "roof-replacement": [
    {
      q: "When is a roof replacement the better next step?",
      a: "Replacement is worth pricing when shingles are curling across several slopes, granules are collecting in the gutters, leaks keep returning, or the roof is near the end of its service life. A repair estimate may still be the right first request if damage is limited.",
    },
    {
      q: "What changes the cost of a roof replacement in Cleveland?",
      a: "Price follows the house: roof size, pitch, tear-off layers, decking repairs, flashing, ice-and-water protection, ventilation, access, and permit fees. This site does not publish a fake local average. Compare written scopes, not just the bottom line.",
    },
    {
      q: "Do Cleveland-area cities require a permit for roof replacement?",
      a: "Permit rules vary by city. Cleveland, Lakewood, and other suburbs may each have their own inspection process. Ask the contractor who follows up what the local requirement is for your address.",
    },
    {
      q: "What should a replacement quote spell out?",
      a: "Ask for the shingle product, underlayment, ice barrier at eaves and valleys, flashing replacement, ventilation, tear-off and disposal, and cleanup. Two quotes are easier to compare when the scope is written the same way.",
    },
  ],
  "storm-damage": [
    {
      q: "What should I do first after wind or hail hits a Cleveland roof?",
      a: "Wait until the storm has passed, stay off the roof, and look from the ground for missing shingles, dented vents, and yard debris. Inside, check ceilings and the attic hatch for new stains or drips. Then request a roofing follow-up.",
    },
    {
      q: "Does storm damage always mean I should file an insurance claim?",
      a: "No. Some damage is a repair issue, and coverage depends on your policy. Read the policy and talk with your insurer or agent. This site cannot decide whether a claim will be paid.",
    },
    {
      q: "Is a tarp the final repair?",
      a: "No. A tarp or interior containment can limit water entry if it can be done safely. The lasting fix depends on finding the opening, such as lifted shingles, torn flashing, or a damaged pipe boot.",
    },
    {
      q: "What photos help after a storm?",
      a: "Take wide shots of each roof slope from the ground, photograph debris, and capture interior stains. Write down the date and the rooms affected. Keep receipts for temporary protection.",
    },
  ],
  "leak-repair": [
    {
      q: "Is a roof leak always directly above the ceiling stain?",
      a: "No. Water can travel along rafters, around a chimney, or from an ice dam at the eave before it shows up inside. Note where the stain is and whether it appears during rain, wind-driven rain, or a thaw.",
    },
    {
      q: "What should I do while a roof is actively leaking?",
      a: "Move valuables, catch dripping water, and avoid opening a wet ceiling unless safety requires it. Stay off the roof. Then request an inspection so the entry point can be traced.",
    },
    {
      q: "Can an ice dam cause a leak that looks like a roof hole?",
      a: "Yes. Meltwater trapped by ice at the eave can back up under shingles and stain upstairs ceilings near outside walls. The fix may involve the roof covering, ice-barrier details, and attic conditions.",
    },
    {
      q: "Will painting over a ceiling stain fix the leak?",
      a: "No. Interior finish work without fixing the roof usually means the stain returns after the next rain or thaw.",
    },
  ],
  "roof-inspection": [
    {
      q: "What does a residential roof inspection usually cover?",
      a: "A useful inspection looks at shingles, flashing, vents, chimneys, valleys, gutters, and, when attic access is safe, ventilation and moisture clues. Ask for photos and a written summary.",
    },
    {
      q: "When should a Cleveland homeowner schedule a roof inspection?",
      a: "Fall is a practical time before lake-effect snow and freeze-thaw weather. Spring is useful after winter ice and wind. Request one sooner if you see an active leak or storm damage.",
    },
    {
      q: "Do I need an inspection if the roof is not leaking?",
      a: "An inspection can still find lifted shingles, tired flashing, or clogged gutters before they become leaks. It is especially useful if the roof is older or you had leaks last winter.",
    },
    {
      q: "Does requesting an inspection obligate me to hire a contractor?",
      a: "No. Sending the form asks for follow-up. You decide whether to repair, monitor, replace, or do nothing.",
    },
  ],
  gutters: [
    {
      q: "Can clogged gutters cause a roof leak?",
      a: "Yes. If gutters are packed with leaves or pitched the wrong way, water can spill behind the fascia or sit against the first course of shingles. In winter that overflow can freeze and contribute to ice dams.",
    },
    {
      q: "How can I tell a gutter problem from a roof leak?",
      a: "Waterfalls at corners during rain, peeling fascia paint, soil erosion under a missing downspout, and ice where a downspout is clogged often point to drainage. A stain can still come from the roof, so describe both the gutter and the interior signs.",
    },
    {
      q: "When should Cleveland gutters be cleaned?",
      a: "Late fall, after most leaves have dropped, is especially useful in Cleveland. Clear downspouts so meltwater has a path before freeze-thaw weather.",
    },
    {
      q: "Should gutters be mentioned in a roof replacement request?",
      a: "Yes. New shingles will not solve a gutter that dumps water behind the drip edge. Mention loose hangers, sagging runs, or soft fascia so the visit can include the roof edge.",
    },
  ],
};

export const serviceAreaFaqs: FaqItem[] = [
  {
    q: "What area does this Cleveland roofing request site cover?",
    a: "The site collects homeowner requests for Cleveland and nearby communities, including Lakewood, Parma, Cleveland Heights, Shaker Heights, Euclid, and other Greater Cleveland ZIP codes. Nearby ZIPs outside the listed suburbs can still be submitted.",
  },
  {
    q: "Why does the ZIP code matter?",
    a: "The ZIP code helps match the request locally. Roofing follow-up, permit rules, and scheduling can differ between Cleveland and surrounding cities.",
  },
  {
    q: "Do older Cleveland homes have different roof problems than suburban ranches?",
    a: "Often, yes. Older gabled homes in neighborhoods such as Ohio City and Tremont may have steep slopes, dormers, and additions from different decades. Suburban ranches more often have simpler asphalt slopes and low-slope porch roofs. Weather is the common thread: storms, fall leaves, and winter ice.",
  },
  {
    q: "Can I request help for a suburb that is not listed?",
    a: "Yes. Submit the form with your ZIP code even if your community is not named on this page. The list is a guide, not a hard boundary.",
  },
  {
    q: "What roofing requests can homeowners in Greater Cleveland send?",
    a: "Repair, replacement, leak tracing, storm damage, inspections, and gutter or drainage problems. Describe what you see and include the ZIP code.",
  },
];

export const postFaqs: Record<string, FaqItem[]> = {
  "cleveland-storm-damage-roof-what-to-do-first": [
    {
      q: "What should a Cleveland homeowner do first after roof storm damage?",
      a: "Wait until it is safe, stay off the roof, and inspect from the ground and from inside the house. Look for missing shingles, debris, and new ceiling stains, then document what you can see.",
    },
    {
      q: "Should I tarp the roof myself?",
      a: "Only if it can be done safely. A tarp can limit water entry, but it is temporary protection, not the final repair.",
    },
    {
      q: "Can this site decide if storm damage is covered by insurance?",
      a: "No. Coverage depends on your policy and your insurer. This site can help you request a roofing follow-up.",
    },
  ],
  "ice-dams-cleveland-roofs": [
    {
      q: "What causes ice dams on Cleveland roofs?",
      a: "Attic heat melts snow on the roof. The water runs toward the colder eave and refreezes, forming a ridge of ice that can trap more meltwater and push it under shingles.",
    },
    {
      q: "Do icicles mean my roof is leaking?",
      a: "Not by themselves. Icicles often appear with ice at the gutter line. Ceiling stains near outside walls after a thaw are a stronger warning sign.",
    },
    {
      q: "Should I chop ice off the roof?",
      a: "Avoid climbing onto an icy roof. Keeping gutters reasonably clear in late fall helps meltwater drain. Longer term, attic air sealing and ventilation matter more than chopping ice.",
    },
  ],
  "roof-replacement-cost-cleveland": [
    {
      q: "Is there one average price for roof replacement in Cleveland?",
      a: "No single average fits every house. Roof size, pitch, tear-off layers, decking, flashing, ice barrier, ventilation, access, and permits all change the quote. This article does not publish a fake local price.",
    },
    {
      q: "How should I compare roof replacement quotes?",
      a: "Compare written scopes. Check whether each quote includes tear-off, ice-and-water shield, new flashing, ventilation, and cleanup. The lowest number is hard to judge if the scopes differ.",
    },
    {
      q: "What should I share when I request a replacement estimate?",
      a: "Share the ZIP code, the approximate roof age if you know it, whether you have active leaks, and photos of the house if you can take them safely.",
    },
  ],
  "signs-you-need-roof-repair-cleveland": [
    {
      q: "What are common signs a Cleveland roof needs repair?",
      a: "Missing, cracked, or curling shingles, granule loss, shingle tabs in the yard, sagging slopes, damaged flashing, daylight in the attic, and ceiling stains after rain are common warning signs.",
    },
    {
      q: "Does an older roof always need replacement?",
      a: "No. Age is a clue, not a diagnosis. A roof with one leak may still be repairable, while widespread curling on an older roof may lead to a replacement conversation.",
    },
    {
      q: "Can I check these signs without walking the roof?",
      a: "Yes. Many issues are visible from the ground with binoculars or from the attic. Do not walk a wet, icy, or steep roof.",
    },
  ],
  "choosing-shingles-cleveland-weather": [
    {
      q: "What shingles are common on Greater Cleveland homes?",
      a: "Most Greater Cleveland houses use asphalt shingles. Architectural, or dimensional, shingles are thicker than 3-tab shingles and usually handle wind better.",
    },
    {
      q: "Does the shingle brand matter more than installation?",
      a: "Installation details matter as much as the product. Flashing, ice-and-water protection at the eaves, and ventilation affect whether a Cleveland roof stays dry.",
    },
    {
      q: "What should I ask before choosing a shingle?",
      a: "Ask for the manufacturer and product name, wind rating, whether starter strip is included, how valleys and ridges will be finished, and how the color works with brick, siding, and trim.",
    },
  ],
  "roof-insurance-claim-northeast-ohio": [
    {
      q: "Does this article tell me whether my roof claim will be paid?",
      a: "No. Policies differ, and the insurer decides coverage. Read your policy and talk with your insurer or agent.",
    },
    {
      q: "What should I document after a Northeast Ohio storm?",
      a: "Photograph damage before temporary repairs if it is safe, list affected rooms and belongings, and keep a log of calls, names, and dates.",
    },
    {
      q: "Where does a roofing inspection fit in a claim?",
      a: "An inspection can describe what is damaged and what repair would involve. It does not decide coverage. Be wary of anyone who guarantees claim approval.",
    },
  ],
  "pitched-and-low-slope-roofs-cleveland": [
    {
      q: "What pitch is a low-slope roof?",
      a: "A roof that rises 3 inches or less for every 12 inches of run (3:12) is commonly called low-slope. Anything steeper is a pitched or steep-slope roof.",
    },
    {
      q: "Is a rubber roof the same as a low-slope roof?",
      a: "No. Low-slope describes the pitch. A rubber roof is one covering used on it, usually an EPDM sheet. TPO, PVC, and modified bitumen are other common choices.",
    },
    {
      q: "Can a steep roof still get ice dams?",
      a: "Yes. Ice dams form at the eaves even on steep roofs if attic heat is uneven.",
    },
    {
      q: "Why should I mention a low-slope porch roof in a request?",
      a: "Low-slope sections often use membranes rather than shingles. Ponding water, open seams, and failed edge metal are common leak sources, and the repair skill set may differ.",
    },
  ],
  "fall-roof-inspection-before-cleveland-winter": [
    {
      q: "Why inspect a Cleveland roof in the fall?",
      a: "Once snow and ice arrive, a small flashing gap can leak for weeks. Fall weather is milder, leaves are dropping, and repairs are easier to schedule than in January.",
    },
    {
      q: "What should a fall roof inspection cover?",
      a: "Shingle condition, pipe boots, vents, chimney flashing, valleys, gutters, downspouts, fascia, and attic ventilation or moisture clues.",
    },
    {
      q: "What can I do from the ground before winter?",
      a: "If you can do it safely, clean gutters, trim branches that scrape the roof, and note missing shingles after fall wind. Request an inspection if the roof is older or leaked last winter.",
    },
  ],
  "gutters-downspouts-roof-leaks": [
    {
      q: "How do gutters cause roof-edge leaks?",
      a: "If a gutter is clogged or pitched the wrong way, water can spill behind the fascia or sit against the first course of shingles. In winter that overflow freezes.",
    },
    {
      q: "Can a gutter problem look like a roof leak?",
      a: "Yes. Overflowing gutters can stain an exterior wall or wet a basement rim joist even when the field of the roof is intact.",
    },
    {
      q: "Why are fall leaves a Cleveland gutter issue?",
      a: "Cleveland's fall leaves fill gutters and downspouts. Late-autumn cleaning helps water leave the roof edge before freeze-thaw weather.",
    },
  ],
  "what-happens-during-roof-inspection": [
    {
      q: "What happens before a roofer climbs during an inspection?",
      a: "The visit usually starts with questions about leaks, roof age, and recent wind or ice. Safe ladder access and clear sides of the house matter.",
    },
    {
      q: "Does a roof inspection include the attic?",
      a: "If attic access is available and safe, the inspector may check for daylight, wet insulation, and ventilation. Photos help you see what they saw.",
    },
    {
      q: "What should I ask for after a roof inspection?",
      a: "Ask for a written summary and photos. If work is recommended, the scope should say what is included. Sending a request through this site does not obligate you to hire anyone.",
    },
  ],
};

export const postAnswers: Record<string, string> = {
  "cleveland-storm-damage-roof-what-to-do-first":
    "After a Cleveland storm, stay off the roof, check the house from the ground and from inside, photograph visible damage, and request a roofing follow-up if shingles are missing or water is entering.",
  "ice-dams-cleveland-roofs":
    "An ice dam is ice at the roof edge that traps melting snow. On Cleveland homes it often starts when attic heat melts snow and the water refreezes at the colder eave.",
  "roof-replacement-cost-cleveland":
    "Roof replacement cost in Cleveland depends on the house: size, pitch, tear-off, decking, flashing, ice barrier, ventilation, access, and permits. Compare written scopes rather than a single advertised average.",
  "signs-you-need-roof-repair-cleveland":
    "Common repair signs include missing or curling shingles, granule loss, damaged flashing, attic daylight, and ceiling stains after rain. Look from the ground first, and request an inspection if water is entering.",
  "choosing-shingles-cleveland-weather":
    "Most Greater Cleveland replacements use asphalt shingles. Architectural shingles are thicker than 3-tab products, but flashing, ice protection, and ventilation matter as much as the brand.",
  "roof-insurance-claim-northeast-ohio":
    "After a Northeast Ohio storm, document damage, protect the house if you can do so safely, and talk with your insurer if you intend to file. This guide is not a coverage decision.",
  "pitched-and-low-slope-roofs-cleveland":
    "A low-slope roof rises 3 inches or less for every 12 inches of run. It usually needs a membrane such as EPDM, TPO, or modified bitumen rather than standard shingles, and most leaks start at seams, edges, and wall joints.",
  "fall-roof-inspection-before-cleveland-winter":
    "A fall roof inspection in Cleveland looks for small openings, tired flashing, and gutter problems before snow and ice make those issues harder and more expensive to reach.",
  "gutters-downspouts-roof-leaks":
    "Clogged or loose gutters can send water behind the fascia, rot the roof edge, and contribute to ice dams. A gutter overflow can look like a roof leak.",
  "what-happens-during-roof-inspection":
    "A professional roof inspection usually starts with questions about leaks and roof age, then checks shingles, flashing, drainage, and, when safe, the attic. Ask for photos and a written summary.",
};
