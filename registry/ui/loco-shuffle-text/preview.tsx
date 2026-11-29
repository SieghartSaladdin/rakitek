import { LocoShuffleText } from "./component";

export default function Preview() {
  return (
    <div
      style={{
        display: "inline-flex",
        fontSize: "var(--rk-font-size-medium, 26px)",
        lineHeight: 1,
      }}
    >
      <LocoShuffleText
        id="preview-shuffle"
        text="Agency"
        glyphs="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@&*"
        stepIntervalMs={28}
        disabled={false}
      />
    </div>
  );
}
