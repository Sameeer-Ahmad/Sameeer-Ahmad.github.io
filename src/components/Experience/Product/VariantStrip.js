import { getVariantName } from "../../../data/productDemo";
import { chip } from "./productStyles";

const VariantStrip = ({ variants, selectedId, onSelect, children }) => (
  <div
    className="mb-5.5 flex flex-wrap gap-2"
    role="group"
    aria-label="Variants"
  >
    {children}
    {variants.map((variant) => (
      <button
        key={variant.id}
        type="button"
        className={chip}
        aria-pressed={variant.id === selectedId}
        onClick={() => onSelect(variant.id)}
      >
        {getVariantName(variant)}
      </button>
    ))}
  </div>
);

export default VariantStrip;
