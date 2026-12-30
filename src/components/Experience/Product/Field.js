import { fieldLabel, textField } from "../Builder/builderStyles";

const Field = ({ label, className = "", onChange, ...input }) => (
  <label className={`${fieldLabel} ${className}`}>
    {label}
    <input
      className={`${textField} h-11.5`}
      type="text"
      autoComplete="off"
      onChange={(event) => onChange(event.target.value)}
      {...input}
    />
  </label>
);

export default Field;
