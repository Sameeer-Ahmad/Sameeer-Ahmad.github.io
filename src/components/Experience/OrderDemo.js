import { useState } from "react";
import {
  categoryColors,
  formatPrice,
  products,
  startQuantities,
} from "../../data/orderDemo";
import { demoHeading } from "../../styles";
import CouponForm from "./CouponForm";
import GiftProgress from "./GiftProgress";
import Icon from "./Icon";
import ProductPicker from "./ProductPicker";
import Stepper from "./Stepper";
import TwoLines from "./TwoLines";
import WindowBar from "./WindowBar";

const payments = [
  { name: "Online", text: "Card, UPI or net banking" },
  { name: "Cash", text: "Collected at delivery or pickup" },
  { name: "Wallet", text: "Uses the balance first" },
];

const heading = `${demoHeading} leading-[1.3]`;
const itemRow =
  "sm:grid-cols-[minmax(0,1fr)_116px_78px_82px] sm:gap-3.5 sm:px-3.5";
const amountRow = "flex min-h-8 items-center justify-between gap-4";
const radio =
  "size-5 flex-none cursor-pointer appearance-none rounded-full border border-[#8b8b88] bg-white checked:border-[6px] checked:border-ink";

const OrderDemo = () => {
  const [quantities, setQuantities] = useState(startQuantities);
  const [orderType, setOrderType] = useState("Delivery");
  const [couponApplied, setCouponApplied] = useState(false);
  const [placeText, setPlaceText] = useState("Place Order");

  const changeQuantity = (name, by) => {
    setQuantities((current) => ({
      ...current,
      [name]: Math.min(9, Math.max(0, (current[name] || 0) + by)),
    }));
  };

  const addedItems = products
    .filter((product) => quantities[product.name])
    .map((product) => ({ ...product, quantity: quantities[product.name] }));
  const fullAmount = addedItems.reduce(
    (sum, item) => sum + (item.oldPrice || item.price) * item.quantity,
    0,
  );
  const amount = addedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const total = Math.round(couponApplied ? amount * 0.9 : amount);
  const discount = fullAmount - total;

  const placeOrder = () => {
    setPlaceText(
      addedItems.length ? "Sample order placed" : "Add a product first",
    );
    setTimeout(() => setPlaceText("Place Order"), 2200);
  };

  return (
    <div
      className="overflow-hidden rounded-[18px] bg-white text-ink"
      role="group"
      aria-label="Demo of an order creation screen"
    >
      <WindowBar
        title="Place New Order"
        hint="Demo, try adding a product"
        hintClass="max-sm:hidden"
      />
      <div className="grid grid-cols-1 min-[1081px]:grid-cols-[minmax(0,1fr)_minmax(330px,400px)]">
        <div className="px-3.5 pb-2.5 pt-4 sm:px-6.5 sm:pb-4.5 sm:pt-5.5">
          <div className="mb-6 flex flex-wrap items-center gap-x-[13px] gap-y-3 rounded-xl border border-[#dededb] px-3.5 py-3">
            <i className="grid size-10.5 place-items-center rounded-full bg-sun text-sm font-semibold not-italic">
              JD
            </i>
            <TwoLines title="John Doe" className="min-w-[150px] flex-1">
              Wallet balance ₹500
            </TwoLines>
            <div
              className="flex w-full sm:w-auto"
              role="radiogroup"
              aria-label="Order type"
            >
              {["Pickup", "Delivery"].map((name) => (
                <label
                  key={name}
                  className="flex min-h-11 flex-1 cursor-pointer items-center gap-[9px] border border-edge px-4 first:-mr-px first:rounded-l-[9px] last:rounded-r-[9px] has-[:checked]:relative has-[:checked]:border-ink has-[:checked]:bg-cream sm:flex-initial"
                >
                  <input
                    className={radio}
                    type="radio"
                    name="kind"
                    value={name}
                    checked={orderType === name}
                    onChange={() => setOrderType(name)}
                  />
                  <span>
                    <b className="font-semibold">{name}</b>
                  </span>
                </label>
              ))}
            </div>
          </div>
          <p className={heading}>Add Items</p>
          <ProductPicker quantities={quantities} onChange={changeQuantity} />
          <p className={heading}>Added Items</p>
          <div
            className={`mt-3 hidden items-center rounded-[9px] bg-ground py-[9px] text-sm font-medium text-soft sm:grid ${itemRow}`}
            aria-hidden="true"
          >
            <span>Name</span>
            <span>Quantity</span>
            <span className="text-right">Price</span>
            <span className="text-right">Amount</span>
          </div>
          <ul>
            {addedItems.map((item) => (
              <li
                key={item.name}
                className={`grid grid-cols-[minmax(0,1fr)_auto_58px] items-center gap-2.5 border-b border-line py-2.5 last:border-b-0 ${itemRow}`}
                style={categoryColors[item.category]}
              >
                <div className="flex items-center gap-3">
                  <i className="hidden size-10.5 flex-none place-items-center rounded-[9px] bg-tint text-deep sm:grid">
                    <Icon name={item.icon} className="size-6 stroke-[1.5]" />
                  </i>
                  <TwoLines title={item.name}>{item.size}</TwoLines>
                </div>
                <Stepper
                  name={item.name}
                  quantity={item.quantity}
                  className="justify-self-start"
                  onChange={changeQuantity}
                />
                <span className="text-right tabular-nums max-sm:hidden">
                  {formatPrice(item.price)}
                </span>
                <strong className="text-right font-semibold tabular-nums">
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </li>
            ))}
          </ul>
          {addedItems.length === 0 && (
            <p className="mt-3 rounded-xl bg-ground px-3.5 py-5.5 leading-[1.3] text-soft">
              Add a product to start the order.
            </p>
          )}
        </div>
        <div className="flex flex-col gap-6 border-t border-line px-4 py-4.5 sm:px-6 sm:pb-6 sm:pt-5.5 min-[1081px]:border-l min-[1081px]:border-t-0">
          <GiftProgress amount={amount} />
          <CouponForm applied={couponApplied} onChange={setCouponApplied} />
          <div>
            <p className={heading}>Price Details</p>
            <TwoLines title="John Doe" className="mb-2 mt-2.5">
              {orderType}, today, 6 to 7 pm
            </TwoLines>
            <dl>
              <div className={amountRow}>
                <dt>Order Amount</dt>
                <dd className="font-semibold tabular-nums">
                  {formatPrice(fullAmount)}
                </dd>
              </div>
              <div className={amountRow}>
                <dt>Discount</dt>
                <dd className="font-semibold tabular-nums">
                  {discount > 0 && "−"}
                  {formatPrice(discount)}
                </dd>
              </div>
              <div className={`${amountRow} mt-2 border-t border-line pt-3`}>
                <dt className="font-semibold">Total Amount</dt>
                <dd className="text-[26px] font-bold tabular-nums tracking-[-0.03em] font-wide">
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>
            <p className="min-h-5 text-right text-sm font-medium leading-[1.3] text-good">
              {discount > 0 &&
                `You save ${formatPrice(discount)} on this order`}
            </p>
          </div>
          <div>
            <p className={heading}>Payment</p>
            <div className="mt-1" role="radiogroup" aria-label="Payment">
              {payments.map(({ name, text }) => (
                <label
                  key={name}
                  className="flex min-h-[54px] cursor-pointer items-center gap-3 border-b border-line"
                >
                  <input
                    className={radio}
                    type="radio"
                    name="pay"
                    value={name}
                    defaultChecked={name === "Cash"}
                  />
                  <span>
                    <b className="block font-semibold leading-[1.2]">{name}</b>
                    <small className="text-sm leading-[1.2] text-soft">
                      {text}
                    </small>
                  </span>
                </label>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="mt-auto min-h-[54px] rounded-[10px] bg-ink px-3 text-center text-lg font-semibold text-white hover:bg-sun hover:text-ink"
            onClick={placeOrder}
          >
            <span aria-live="polite">{placeText}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDemo;
