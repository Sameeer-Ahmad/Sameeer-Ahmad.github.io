import { formatPrice } from "../../data/orderDemo";
import Icon from "./Icon";

const TOTE_BAG_AT = 999;
const BOTTLE_AT = 1999;

const getMessage = (amount) => {
  if (amount < TOTE_BAG_AT)
    return `Add ${formatPrice(TOTE_BAG_AT - amount)} more to get a tote bag free`;
  if (amount < BOTTLE_AT)
    return `Tote bag added. Add ${formatPrice(BOTTLE_AT - amount)} more for a steel bottle instead`;
  return "Steel bottle added to this order for free";
};

const getProgress = (amount) => {
  if (amount < TOTE_BAG_AT) return (amount / TOTE_BAG_AT) * 50;
  return Math.min(
    100,
    50 + ((amount - TOTE_BAG_AT) / (BOTTLE_AT - TOTE_BAG_AT)) * 50,
  );
};

const GiftProgress = ({ amount }) => {
  const progress = getProgress(amount);

  return (
    <div className="grid grid-cols-[1fr_78px] gap-4 rounded-xl border border-[#ecd68f] bg-[#fdf5da] p-4">
      <div>
        <small className="text-sm text-soft">Free gift offer</small>
        <p
          className="mt-[3px] min-h-[63px] text-md font-semibold leading-[1.3]"
          aria-live="polite"
        >
          {getMessage(amount)}
        </p>
        <div className="relative mt-2.5 h-4 before:absolute before:inset-x-0 before:top-1.5 before:h-1 before:rounded-[9px] before:bg-[#e5d398]">
          <i
            className="absolute left-0 top-[5px] h-1.5 rounded-[9px] bg-[#c98d00] transition-[width] duration-[400ms]"
            style={{ width: `${progress}%` }}
          ></i>
          <b
            className="absolute top-0 -ml-2 size-4 rounded-full bg-[#c98d00] shadow-[0_0_0_4px_rgb(201_141_0/0.25)] transition-[left] duration-[400ms]"
            style={{ left: `clamp(8px, ${progress}%, calc(100% - 8px))` }}
          ></b>
          <span className="absolute left-1/2 top-0.5 h-3 w-0.5 bg-[#8f6500]"></span>
        </div>
        <div
          className="mt-1.5 grid grid-cols-2 text-xs text-[#5c4a12]"
          aria-hidden="true"
        >
          <span className="translate-x-1/2 justify-self-end">
            {formatPrice(TOTE_BAG_AT)}
          </span>
          <span className="text-right">{formatPrice(BOTTLE_AT)}</span>
        </div>
      </div>
      <div
        className="relative grid origin-top rotate-[4deg] justify-items-center gap-[3px] self-center rounded-[10px] bg-white px-1.5 pb-[11px] pt-5 text-xs text-[#8a5a00] shadow-[0_6px_16px_rgb(90_65_0/0.16)]"
        aria-hidden="true"
      >
        <i className="absolute top-[7px] size-2 rounded-full bg-[#e5d398]"></i>
        <Icon name="gift" className="size-6 stroke-[1.5]" />
        <b className="font-semibold text-ink">
          {amount < BOTTLE_AT ? "Tote bag" : "Bottle"}
        </b>
        <em className="font-bold not-italic">FREE</em>
      </div>
    </div>
  );
};

export default GiftProgress;
