/** The anchor for one question, so a search result can link straight to its answer. */
export function faqId(question: string) {
  return `faq-${question.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}
