import { useState } from "react";
import { formatPrice } from "../../../data/orderDemo";
import { stores } from "../../../data/productDemo";
import ListHeader from "../Builder/ListHeader";
import RowButton from "../Builder/RowButton";
import { iconSize, segment, segments } from "../Builder/builderStyles";
import Icon from "../Icon";
import Field from "./Field";
import { fieldGrid } from "./productStyles";
import Toggle from "./Toggle";
import VariantStrip from "./VariantStrip";

const MAX_TIERS = 3;

const PricingTab = ({
  variants,
  variant,
  isFormValid,
  onSelect,
  onChangeVariant,
}) => {
  const [store, setStore] = useState(stores[0]);
  const { prices, variesByStore } = variant;
  const place = variesByStore ? store : "everywhere";
  const { price, discount, tiers } = prices[place] || prices.everywhere;

  const changePrice = (values) =>
    onChangeVariant({
      prices: {
        ...prices,
        [place]: { price, discount, tiers, ...values },
      },
    });

  const changeTier = (tier, values) =>
    changePrice({
      tiers: tiers.map((other) =>
        other === tier ? { ...tier, ...values } : other,
      ),
    });

  const addTier = () => {
    const id = Math.max(0, ...tiers.map((tier) => tier.id)) + 1;
    changePrice({ tiers: [...tiers, { id, quantity: "", price: "" }] });
  };

  return (
    <>
      <VariantStrip
        variants={variants}
        selectedId={variant.id}
        onSelect={onSelect}
      />
      <Toggle
        label="Varies by store"
        isOn={variesByStore}
        onChange={(isOn) => onChangeVariant({ variesByStore: isOn })}
      />
      {variesByStore && (
        <div
          className={`${segments} mt-1.5 sm:max-w-[320px]`}
          role="group"
          aria-label="Store"
        >
          {stores.map((name) => (
            <button
              key={name}
              type="button"
              className={segment}
              aria-pressed={store === name}
              onClick={() => isFormValid() && setStore(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <div className={`${fieldGrid} mt-3`}>
        <Field
          label="Price (₹)"
          type="number"
          required
          min="1"
          value={price}
          onChange={(value) => changePrice({ price: value })}
        />
        <Field
          label="Discount (₹)"
          type="number"
          min="0"
          max={price}
          value={discount}
          onChange={(value) => changePrice({ discount: value })}
        />
      </div>
      <p className="mt-3 text-sm text-soft" aria-live="polite">
        Customers pay{" "}
        <b className="font-semibold text-ink">
          {formatPrice(Math.max(0, price - discount))}
        </b>
      </p>
      <div className="mt-3 border-t border-line pt-2">
        <ListHeader
          title="Pricing tiers"
          action="+ Add Tier"
          disabled={tiers.length === MAX_TIERS}
          onAction={addTier}
        />
        <ul className="grid gap-3">
          {tiers.map((tier, index) => (
            <li
              key={tier.id}
              className="grid grid-cols-[1fr_1fr_40px] items-end gap-3"
            >
              <Field
                label="From quantity"
                type="number"
                required
                min="2"
                value={tier.quantity}
                onChange={(quantity) => changeTier(tier, { quantity })}
              />
              <Field
                label="Price each (₹)"
                type="number"
                required
                min="1"
                value={tier.price}
                onChange={(value) => changeTier(tier, { price: value })}
              />
              <RowButton
                label={`Delete tier ${index + 1}`}
                onClick={() =>
                  changePrice({
                    tiers: tiers.filter((other) => other !== tier),
                  })
                }
              >
                <Icon name="bin" className={iconSize} />
              </RowButton>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default PricingTab;
