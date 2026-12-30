import { fieldLabel, textField } from "../Builder/builderStyles";
import Field from "./Field";
import { fieldGrid } from "./productStyles";

const DetailsTab = ({ product, onChange }) => (
  <div className={fieldGrid}>
    <Field
      label="Brand"
      maxLength="20"
      value={product.brand}
      onChange={(brand) => onChange({ brand })}
    />
    <Field
      label="Name"
      required
      maxLength="30"
      value={product.name}
      onChange={(name) => onChange({ name })}
    />
    <Field
      label="Category"
      required
      maxLength="30"
      value={product.category}
      onChange={(category) => onChange({ category })}
    />
    <Field
      label="Tag"
      maxLength="30"
      value={product.tag}
      onChange={(tag) => onChange({ tag })}
    />
    <label className={`${fieldLabel} col-span-full`}>
      Description
      <textarea
        className={`${textField} resize-none py-2.5 leading-[1.4]`}
        rows="3"
        maxLength="160"
        value={product.description}
        onChange={(event) => onChange({ description: event.target.value })}
      />
    </label>
  </div>
);

export default DetailsTab;
