import { Fragment } from "react";
import styles from "./styles.module.css";

/** Renders paragraphs where *word* is the italic accent and a newline is a line break; every word becomes a highlightable span. */
export function StoryCopy({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((paragraph, p) => (
        <p key={p}>
          {paragraph.split("\n").map((line, l) => (
            <Fragment key={l}>
              {l > 0 && <br />}
              {line.split(/(\s+)/).map((token, t) => {
                if (!token.trim()) return token;
                const accent = /^\*.+\*[.,!?]?$/.test(token);
                const text = token.replace(/\*/g, "");
                return accent ? (
                  <em key={t} className={styles.accent} data-word="">
                    {text}
                  </em>
                ) : (
                  <span key={t} data-word="">
                    {text}
                  </span>
                );
              })}
            </Fragment>
          ))}
        </p>
      ))}
    </>
  );
}
