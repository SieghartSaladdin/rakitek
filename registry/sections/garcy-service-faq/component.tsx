import styles from "./styles.module.css";

export interface GarcyFaqItem {
  question: string;
  answer: string;
}

export interface GarcyServiceFaqProps {
  id?: string;
  title?: string;
  items: GarcyFaqItem[];
  /** Index of an item that starts open, or -1. */
  openIndex?: number;
}

export function GarcyServiceFaq({ id, title = "A few things you might be wondering.", items, openIndex = -1 }: GarcyServiceFaqProps) {
  const titleId = id ? `${id}-title` : undefined;
  return (
    <section id={id} className={styles.band} aria-labelledby={titleId}>
      <div className={styles.faq}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {items.map((item, i) => (
          <details key={item.question} className={styles.item} open={i === openIndex}>
            <summary className={styles.question}>{item.question}</summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default GarcyServiceFaq;
