import { stores } from "../../../data/productDemo";
import { fieldLabel, textField } from "../Builder/builderStyles";
import VariantStrip from "./VariantStrip";

const getStockState = (stock, lowStock) => {
  if (!Number(stock)) {
    return { name: "Out of stock", color: "bg-[#fae3dd] text-bad" };
  }
  if (Number(stock) <= Number(lowStock)) {
    return { name: "Low stock", color: "bg-[#fbecc2] text-[#6b4a05]" };
  }
  return { name: "In stock", color: "bg-[#e2f1e5] text-good" };
};

const InventoryTab = ({ variants, variant, onSelect, onChangeVariant }) => {
  const { stock, lowStock } = variant;

  return (
    <>
      <VariantStrip
        variants={variants}
        selectedId={variant.id}
        onSelect={onSelect}
      />
      <div className={`${fieldLabel} flex justify-between pb-2`}>
        <p>Store</p>
        <p>Stock</p>
      </div>
      <ul className="border-t border-line">
        {stores.map((store) => {
          const { name, color } = getStockState(stock[store], lowStock);
          return (
            <li
              key={store}
              className="flex items-center gap-3 border-b border-line py-3 font-semibold"
            >
              {store}
              <span
                className={`ml-auto whitespace-nowrap rounded-full px-3 py-1.5 text-sm leading-none ${color}`}
              >
                {name}
              </span>
              <input
                className={`${textField} !mt-0 h-11 !w-[86px] text-center`}
                type="number"
                min="0"
                required
                aria-label={`Stock in ${store}`}
                value={stock[store]}
                onChange={(event) =>
                  onChangeVariant({
                    stock: { ...stock, [store]: event.target.value },
                  })
                }
              />
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default InventoryTab;
