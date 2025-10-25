export function slugify(title) {
  return title
    .normalize("NFKD") // split accents
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove non-word chars
    .replace(/\s+/g, "-") // spaces → dashes
    .replace(/-+/g, "-"); // collapse dashes
}

export function convertDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString); // e.g. "2025-10-24T04:55:12.345Z"
  // Fallback if invalid date
  if (isNaN(date)) return dateString;

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // months start from 0
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}
