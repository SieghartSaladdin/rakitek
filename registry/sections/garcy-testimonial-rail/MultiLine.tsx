import { Fragment } from "react";

/** Render lines joined by <br>, matching the original markup. */
export function MultiLine({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}
