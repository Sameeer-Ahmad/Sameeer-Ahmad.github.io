import Field from "./Field";
import { fieldGrid } from "./productStyles";
import Toggle from "./Toggle";

const OtherTab = ({ product, onChange }) => (
  <>
    <div className={`${fieldGrid} mb-3`}>
      <Field
        label="Pre-order Handling Days"
        type="number"
        min="0"
        value={product.handlingDays}
        onChange={(handlingDays) => onChange({ handlingDays })}
      />
      <Field
        label="Bulk Order Threshold"
        type="number"
        min="0"
        value={product.bulkOrder}
        onChange={(bulkOrder) => onChange({ bulkOrder })}
      />
      <Field
        label="Grown in"
        maxLength="30"
        value={product.origin}
        onChange={(origin) => onChange({ origin })}
      />
    </div>
    <Toggle
      label="Perishable item"
      isOn={product.isPerishable}
      onChange={(isPerishable) => onChange({ isPerishable })}
    />
  </>
);

export default OtherTab;
