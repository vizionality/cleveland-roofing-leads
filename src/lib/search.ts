// Search matching, shared by the header panel (in the browser) and /search (on the server).
// It must not import the site's content, so the browser only downloads the index when it is needed.

export type SearchKind = "Service" | "Local page" | "Blog" | "FAQ" | "Page";

export type SearchEntry = {
  kind: SearchKind;
  title: string;
  /** Shown under the title. */
  summary: string;
  href: string;
  /** Where an FAQ lives, such as "Lakewood". */
  context?: string;
  /** What the page is mainly for, beyond its title. Matched, but never shown. */
  topics?: string;
  /** Other words on the page: matched, but never shown. */
  words: string;
};

export type SearchOutcome = {
  results: SearchEntry[];
  /** False when no page has every word, so the results only match some of them. */
  matchedAll: boolean;
};

export const SEARCH_QUERY_MAX = 100;
const MAX_TERMS = 8;

const STOP_WORDS = new Set(
  ("a an and any are as at be by can coming could did do does for from get got had has have help how i if im in into is it its me much my " +
    "need of on or our please should so some that the their them there they this to up us want was we were what when " +
    "where which who why will with would you your").split(" "),
);

// Homeowner wording mapped to the words the pages use.
const SYNONYMS: Record<string, string[]> = {
  adjuster: ["insurance", "claim"],
  broken: ["damage", "repair"],
  call: ["contact"],
  cheap: ["cost"],
  drip: ["leak"],
  email: ["contact"],
  eavestrough: ["gutter"],
  expensive: ["cost"],
  fix: ["repair"],
  hts: ["heights"],
  hurricane: ["storm", "wind"],
  icicle: ["ice", "dam"],
  inspector: ["inspection"],
  new: ["replacement"],
  patch: ["repair"],
  phone: ["contact"],
  price: ["cost"],
  quote: ["estimate", "contact"],
  rain: ["storm", "leak"],
  reroof: ["replacement"],
  roofer: ["contractor", "contact"],
  suburb: ["area"],
  tornado: ["storm", "wind"],
  water: ["leak"],
  wet: ["leak"],
};

export function toWords(text: string): string[] {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/** Trims common endings, so "leaking", "leaks", and "leak" match each other. */
function stem(word: string): string {
  let root = word;
  if (root.length > 3 && root.endsWith("s") && !root.endsWith("ss")) root = root.slice(0, -1);
  if (root.length > 7 && root.endsWith("ment")) root = root.slice(0, -4);
  else if (root.length > 6 && root.endsWith("tion")) root = root.slice(0, -3);
  else if (root.length > 5 && root.endsWith("ing")) root = root.slice(0, -3);
  else if (root.length > 4 && root.endsWith("ed")) root = root.slice(0, -2);
  if (/([^aeiouls])\1$/.test(root)) root = root.slice(0, -1);
  if (root.length > 3 && root.endsWith("e")) root = root.slice(0, -1);
  return root;
}

const synonymsByStem = new Map(
  Object.entries(SYNONYMS).map(([word, others]) => [stem(word), others.map(stem)]),
);

/** Edits between two words, counting swapped neighbors as one. Gives up above `max`. */
function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let beforeLast: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], beforeLast[j - 2] + 1);
      }
    }
    if (Math.min(...row) > max) return max + 1;
    beforeLast = last;
    last = row;
  }
  return last[b.length];
}

// Title, topics, summary, and other words.
const FIELD_WEIGHTS = [10, 6, 4, 1.5];
const KIND_WEIGHTS: Record<SearchKind, number> = {
  Service: 1.4,
  Page: 1.2,
  "Local page": 1.1,
  Blog: 1,
  FAQ: 0.6,
};

export function createSearch(entries: SearchEntry[]) {
  const stems = new Map<string, string>();
  const docs = entries.map((entry) => {
    const fields = [
      entry.title,
      entry.topics ?? "",
      `${entry.summary} ${entry.context ?? ""}`,
      entry.words,
    ].map((text) => [...new Set(toWords(text))]);
    for (const word of fields.flat()) if (!stems.has(word)) stems.set(word, stem(word));
    return { entry, fields };
  });

  /** Every word on the site that a search term matches, and how well (0 to 1). */
  function matchTerm(term: string): Map<string, number> {
    const matches = new Map<string, number>();
    const root = stem(term);
    const synonyms = synonymsByStem.get(root) ?? [];
    for (const [word, wordStem] of stems) {
      if (word === term) matches.set(word, 1);
      else if (wordStem === root) matches.set(word, 0.95);
      else if (term.length > 1 && word.startsWith(term)) matches.set(word, 0.75);
      else if (synonyms.includes(wordStem)) matches.set(word, 0.6);
    }
    // Only guess at typos when nothing matches as typed, so "hail" never finds "nail".
    if (matches.size || term.length < 4 || /\d/.test(term)) return matches;
    let closest = term.length >= 8 ? 2 : 1;
    // Short words have too many near neighbors, such as "mold" and "old".
    const firstLetterMustMatch = term.length < 6 || closest > 1;
    for (const word of stems.keys()) {
      if (word.length < 4) continue;
      const distance = editDistance(term, word, closest);
      if (distance > closest || (firstLetterMustMatch && word[0] !== term[0])) continue;
      if (distance < closest) {
        closest = distance;
        matches.clear();
      }
      matches.set(word, 0.5);
    }
    // The corrected word also finds its other forms.
    const roots = new Set([...matches.keys()].map((word) => stems.get(word)));
    for (const [word, wordStem] of stems) {
      if (roots.has(wordStem) && !matches.has(word)) matches.set(word, 0.5);
    }
    return matches;
  }

  return function search(query: string): SearchOutcome {
    const typed = [...new Set(toWords(query.slice(0, SEARCH_QUERY_MAX)))];
    const terms = typed.filter((word) => !STOP_WORDS.has(word)).slice(0, MAX_TERMS);
    if (!terms.length) return { results: [], matchedAll: true };

    const scores = docs.map(() => 0);
    const found = docs.map(() => 0);
    for (const term of terms) {
      const matches = matchTerm(term);
      const points = docs.map(({ fields }) =>
        fields.reduce((total, words, field) => {
          const best = words.reduce((high, word) => Math.max(high, matches.get(word) ?? 0), 0);
          // The bonus puts "Parma" ahead of "Parma Heights" when someone types "parma".
          const shortTitleBonus = field === 0 ? (10 * best) / words.length : 0;
          return total + best * FIELD_WEIGHTS[field] + shortTitleBonus;
        }, 0),
      );
      // Words that are on every page, such as "roof", count for less.
      const rarity = Math.log(1 + docs.length / Math.max(1, points.filter(Boolean).length));
      points.forEach((value, index) => {
        if (!value) return;
        scores[index] += value * rarity;
        found[index] += 1;
      });
    }

    const mostFound = Math.max(...found);
    if (!mostFound) return { results: [], matchedAll: true };
    const results = docs
      .map(({ entry }, index) => ({ entry, index, score: scores[index] * KIND_WEIGHTS[entry.kind] }))
      .filter(({ index }) => found[index] === mostFound)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map(({ entry }) => entry);
    return { results, matchedAll: mostFound === terms.length };
  };
}
