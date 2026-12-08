export interface GarcyPaletteItem {
  title: string;
  /** Group/type label shown on the right ("Page", "Project", "Service"). */
  type: string;
  href: string;
  description?: string;
}

const clean = (s?: string) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Accent-insensitive filter; titles that start with a term rank first. */
export function searchItems(items: GarcyPaletteItem[], query = "", filter = "") {
  const terms = clean(query).trim().split(/\s+/).filter(Boolean);
  return items
    .filter((item) => (!filter || item.type === filter) && terms.every((t) => clean(`${item.title} ${item.description ?? ""}`).includes(t)))
    .map((item, index) => ({
      item,
      index,
      score: terms.reduce((s, t) => s + (clean(item.title).startsWith(t) ? 3 : clean(item.title).includes(t) ? 2 : 0), 0),
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((x) => x.item);
}
