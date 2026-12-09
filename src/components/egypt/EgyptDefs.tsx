import Art from "./Art";
import { DEFS } from "./artwork";

/** Paylaşılan gradyan, desen ve sembol tanımları. Layout'ta bir kez render edilir. */
export default function EgyptDefs() {
  return (
    <Art
      html={`<defs>${DEFS}</defs>`}
      width="0"
      height="0"
      className="pointer-events-none absolute"
      aria-hidden="true"
    />
  );
}
