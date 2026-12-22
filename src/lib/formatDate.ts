const longDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** "2026-03-12" becomes "March 12, 2026". */
export function formatDate(isoDate: string) {
  return longDate.format(new Date(isoDate));
}
