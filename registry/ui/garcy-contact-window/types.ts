export interface GarcyContactService {
  title: string;
  /** Exactly three budget stops, low to high. */
  budgets: [string, string, string];
}

export interface GarcyContactValues {
  name: string;
  email: string;
  note: string;
  service: string;
  budget: string;
}

export interface GarcyContactCopy {
  intro: string;
  introStrong: string;
  detailsLabel: string;
  mandatoryLabel: string;
  namePlaceholder: string;
  nameLabel: string;
  emailPlaceholder: string;
  emailLabel: string;
  bookCallLabel: string;
  continueLabel: string;
  enterLabel: string;
  backLabel: string;
  /** "{name}" is replaced with the visitor's name. */
  serviceQuestion: string;
  serviceGroupLabel: string;
  serviceTypeLabel: string;
  /** "{name}" and "{service}" are replaced. */
  budgetQuestion: string;
  budgetLabel: string;
  continueWithLabel: string;
  noteLabel: string;
  optionalLabel: string;
  notePlaceholder: string;
  sendLabel: string;
  successLines: string[];
  successClosing: string;
  errorFallback: string;
}

export const DEFAULT_COPY: GarcyContactCopy = {
  intro: "You have something that matters. Tell us what is on your mind, and we will get back to you within one working day.",
  introStrong: "Let’s make it happen.",
  detailsLabel: "Start with your details",
  mandatoryLabel: "* Mandatory, thanks",
  namePlaceholder: "Your name*",
  nameLabel: "Name",
  emailPlaceholder: "Your email*",
  emailLabel: "Email",
  bookCallLabel: "Book a call",
  continueLabel: "Continue",
  enterLabel: "Enter",
  backLabel: "Back",
  serviceQuestion: "{name}, what are you interested in?",
  serviceGroupLabel: "Select a service",
  serviceTypeLabel: "Service",
  budgetQuestion: "{name}, what’s your budget for {service}?",
  budgetLabel: "Project budget",
  continueWithLabel: "Continue with",
  noteLabel: "Describe your project",
  optionalLabel: "Optional",
  notePlaceholder: "What do you have in mind?",
  sendLabel: "Send and Smile",
  successLines: ["Thank you! Your journey starts now.", "Check your inbox within one working day."],
  successClosing: "Let’s make it happen.",
  errorFallback: "Your message could not be sent. Please try again.",
};

export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
