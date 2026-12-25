/** "2025 · Nov" becomes "Nov 2025". */
export function formatDate(date: string) {
  return date.split(" · ").reverse().join(" ");
}
