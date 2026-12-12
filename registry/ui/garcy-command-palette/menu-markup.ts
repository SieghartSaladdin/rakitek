import { floppyModel } from "./floppy";
import { CONTACT, FLOPPY, ICONS, MENU_TEXT as T } from "./content";

// Markup builders for the studio search dialog. The source's menu-markup.ts holds the same DOM as fixed HTML with
// its own copy, links and asset files; here the text and assets come from the component's props.

/** Studio search dialog markup (search window, floppy, disk stack, contact fallback). */
export const STUDIO_MENU_HTML = `<div class="menu-tv" aria-hidden="true"></div><button class="menu-close" aria-label="${T.close}"><span class="esc-key">esc</span></button>
 <div class="menu-composition"><div class="menu-window"><label class="menu-search-row"><img src="${ICONS.search}" alt=""><input aria-label="${T.placeholder}" role="combobox" aria-autocomplete="list" aria-controls="studio-results" aria-expanded="true" autocomplete="off" spellcheck="false" placeholder="${T.placeholder}"></label><section class="menu-panel"><div class="menu-filters" aria-label="Search filters">${T.filters.map(([type, label]) => `<button data-filter="${type}" aria-pressed="false">${label}</button>`).join("")}</div><div class="menu-results" id="studio-results" role="listbox" aria-label="${T.suggestions}"><div class="menu-selection" aria-hidden="true"></div></div><p class="menu-status" role="status"></p></section></div>
 <div class="menu-floppy"><button class="floppy-grip" aria-label="${T.rotate}">${floppyModel("garcy")}</button><p class="menu-eject">${T.eject}<span>${T.rotate}</span></p></div></div>
 <section class="menu-disks" aria-label="Choose a studio" hidden><div class="disk-orbit"><a class="studio-disk disk-tesseral" href="${FLOPPY.second.href}" aria-label="${FLOPPY.second.label}">${floppyModel("tesseral")}</a></div><button class="menu-return">${T.back}</button><p>${T.choose}</p></section>
 <section class="menu-contact" hidden aria-label="${T.contactLabel}"><h2>${T.contactHeading}</h2><a href="mailto:${T.contactEmail}">${T.contactEmail} ↗</a><button class="menu-contact-back">${T.back}</button></section>`;

/** One search result row. */
export function resultRow(item: { title: string; type: string; href: string }, index: number) {
  const row = document.createElement("a");
  row.href = item.href;
  row.className = "menu-result";
  row.id = `studio-result-${index}`;
  row.setAttribute("role", "option");
  row.tabIndex = -1;
  const label = document.createElement("span");
  label.className = "menu-result-title";
  label.textContent = item.title;
  const arrow = document.createElement("img");
  arrow.src = ICONS.arrow;
  arrow.alt = "";
  label.append(arrow);
  const type = document.createElement("span");
  type.className = "menu-result-type";
  type.textContent = item.type;
  const enter = document.createElement("span");
  enter.className = "menu-enter";
  enter.textContent = CONTACT.steps.enter;
  type.append(enter);
  row.append(label, type);
  return row;
}
