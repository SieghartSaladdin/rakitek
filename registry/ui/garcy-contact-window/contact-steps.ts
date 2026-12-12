import { CONTACT, ICONS, SERVICES } from "./content";

// Markup builders for the five contact steps. The source's contact-steps.ts holds the same DOM with its own
// copy, booking link and asset files; here the text and assets come from the component's props.

export type ContactValues = { name: string; email: string; note: string };

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

const S = CONTACT.steps;
const action = (label: string) =>
  `<button class="contact-next" type="submit">${label}<img src="${ICONS.contactArrow}" alt=""><span class="contact-enter">${S.enter}</span></button>`;
const serviceTitle = (i: number) => SERVICES[i].contactTitle || SERVICES[i].title;

/** Markup of each step of the five-step contact window. */
export function contactStepHtml(step: number, values: ContactValues, serviceIndex: number, budget: number) {
  const name = escapeHtml(values.name);
  const budgets = SERVICES[serviceIndex].budgets;
  const intro = `<p class="contact-intro">${CONTACT.introHtml}</p>`;
  const back = step > 1 && step < 5 ? `<button class="contact-back" type="button"><img src="${ICONS.back}" alt="">${S.back}</button>` : "";
  if (step === 1)
    return `${back}${intro}<div class="contact-label">${S.details} <span>${S.mandatory}</span></div><div class="contact-fields"><label class="contact-field"><img src="${ICONS.person}" alt=""><input placeholder="${S.name}" name="name" aria-label="Name" autocomplete="given-name" required maxlength="100" value="${name}"></label><label class="contact-field"><img src="${ICONS.email}" alt=""><input placeholder="${S.email}" name="email" aria-label="Email" type="email" autocomplete="email" required maxlength="254" value="${escapeHtml(values.email)}"></label></div><div class="contact-actions"><a href="${CONTACT.calendar}" target="_blank" rel="noopener">${S.call}<img src="${ICONS.calendar}" alt=""></a>${action(S.next)}</div>`;
  if (step === 2)
    return `${back}<h2>${name}, ${S.interest}</h2><div class="contact-services" role="group" aria-label="Select a service"><div class="menu-selection" aria-hidden="true"></div>${SERVICES.map(
      (_, i) =>
        `<button type="button" class="menu-result" data-service="${i}" aria-pressed="${i === serviceIndex}" aria-selected="${i === serviceIndex}"><span class="menu-result-title">${escapeHtml(serviceTitle(i))}<img src="${ICONS.contactArrow}" alt=""></span><span class="menu-result-type">Service<span class="menu-enter">${S.enter}</span></span></button>`,
    ).join("")}</div>`;
  if (step === 3)
    return `${back}<h2>${name}, ${S.budget} ${escapeHtml(serviceTitle(serviceIndex))}?</h2><div class="budget-control" style="--budget:${budget}"><button class="budget-selection" type="submit" aria-label="${S.next} with ${budgets[budget]}"><span class="budget-price">${budgets[budget]}</span><span class="contact-enter">${S.enter}</span></button><input name="budget" aria-label="Project budget" type="range" min="0" max="2" step="1" value="${budget}" aria-valuetext="${budgets[budget]}"></div><div class="budget-labels" aria-hidden="true">${budgets.map((price) => `<span>${price}</span>`).join("")}</div>`;
  if (step === 4)
    return `${back}${intro}<label class="contact-label" for="project-note">${S.note} <span>${S.optional}</span></label><textarea id="project-note" name="note" aria-label="${S.note}" maxlength="10000" placeholder="${S.notePlaceholder}">${escapeHtml(values.note)}</textarea><input class="contact-trap" name="contact_website_check" tabindex="-1" autocomplete="off" data-1p-ignore data-lpignore="true" aria-hidden="true"><p class="contact-error" role="alert"></p><div class="contact-actions"><span></span>${action(S.send)}</div>`;
  return `<div class="contact-success" role="status"><span class="success-mark" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><path d="M13 33 26 45 51 18" stroke="#dadada" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><canvas width="64" height="64"></canvas></span><p>${CONTACT.successHtml}</p><p class="success-closing">${CONTACT.closing}</p></div>`;
}
