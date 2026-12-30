import {
  createVariant,
  extraValues,
  getVariantName,
} from "../../../data/productDemo";
import { demoHeading } from "../../../styles";
import { fieldLabel } from "../Builder/builderStyles";
import Field from "./Field";
import { chip, fieldGrid } from "./productStyles";

const VariantsTab = ({
  product,
  variant,
  onChange,
  onChangeVariant,
  onSelect,
}) => {
  const { options, variants } = product;

  const selectValue = (level, value) => {
    const values = variant.values.map((other, index) =>
      index === level ? value : other,
    );
    onSelect(
      variants.find((other) => other.values.join() === values.join()).id,
    );
  };

  const addValue = (level) => {
    const value = extraValues[options[level].name];
    const newVariants = options[1 - level].values.map((other, index) =>
      createVariant(
        variants.length + index + 1,
        level === 0 ? [value, other] : [other, value],
        variant.prices.everywhere.price,
      ),
    );
    onChange({
      options: options.map((option, index) =>
        index === level
          ? { ...option, values: [...option.values, value] }
          : option,
      ),
      variants: [...variants, ...newVariants],
    });
  };

  return (
    <>
      {options.map(({ name, values }, level) => (
        <div
          key={name}
          className={`mb-4.5 ${level ? "border-l-2 border-line pl-4 sm:ml-5" : ""}`}
          role="group"
          aria-label={name}
        >
          <p className={fieldLabel}>{name}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {values.map((value) => (
              <button
                key={value}
                type="button"
                className={chip}
                aria-pressed={variant.values[level] === value}
                onClick={() => selectValue(level, value)}
              >
                {value}
              </button>
            ))}
            {!values.includes(extraValues[name]) && (
              <button
                type="button"
                className="min-h-10 px-2 text-sm font-semibold hover:underline hover:underline-offset-4"
                onClick={() => addValue(level)}
              >
                + Add {extraValues[name]}
              </button>
            )}
          </div>
        </div>
      ))}
      <div className="rounded-xl bg-ground p-4 sm:p-5">
        <p className={`${demoHeading} mb-3.5`}>{getVariantName(variant)}</p>
        <div className={fieldGrid}>
          <Field
            label="Barcode"
            inputMode="numeric"
            maxLength="14"
            value={variant.barcode}
            onChange={(barcode) => onChangeVariant({ barcode })}
          />
          <Field
            label="Low Stock Alert"
            type="number"
            min="0"
            value={variant.lowStock}
            onChange={(lowStock) => onChangeVariant({ lowStock })}
          />
        </div>
      </div>
    </>
  );
};

export default VariantsTab;
