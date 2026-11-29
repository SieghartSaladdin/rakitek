import { LocoRuledButton } from "./component";

export default function Preview() {
  return (
    <div style={{ width: "360px", maxWidth: "100%" }}>
      <LocoRuledButton
        id="preview-ruled-button"
        label="Agency"
        href="#agency"
        icon="→"
        fullWidth={true}
        noMinWidth={false}
        external={false}
      />
    </div>
  );
}
