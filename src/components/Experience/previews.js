import { useState } from "react";

const box =
  "mb-5.5 flex h-[148px] flex-col justify-center gap-3 rounded-[14px] text-sm leading-[1.3]";
const row = "flex items-center justify-between gap-2.5";
const stockRow = "grid grid-cols-[1fr_44px_44px] items-center gap-2";
const quiet = "text-[#5a5a5e]";

const Stock = ({ children, isLow }) => (
  <em
    className={`whitespace-nowrap rounded-[7px] border bg-white py-1 text-center font-semibold not-italic ${isLow ? "border-bad text-bad" : "border-[#d4d4d0] text-ink"}`}
  >
    {children}
  </em>
);

export const StockPreview = () => (
  <div className={`${box} bg-ground px-4.5 py-4`} aria-hidden="true">
    <p className={stockRow}>
      <span className={quiet}>Product</span>
      <span className={`${quiet} text-center`}>City</span>
      <span className={`${quiet} text-center`}>Lake</span>
    </p>
    <p className={stockRow}>
      <b className="font-semibold">Basmati rice</b>
      <Stock>50</Stock>
      <Stock>48</Stock>
    </p>
    <p className={stockRow}>
      <b className="font-semibold">Olive oil</b>
      <Stock isLow>3</Stock>
      <Stock>30</Stock>
    </p>
  </div>
);

export const PackingPreview = () => (
  <div
    className={`${box} border border-dashed border-[#a9a9a5] bg-white px-4.5 py-4`}
    aria-hidden="true"
  >
    <p className={row}>
      <b className="font-semibold">Medium Box</b>
      <span className={quiet}>Box 1 of 2</span>
    </p>
    <i className="block h-[38px] bg-barcode"></i>
    <p className={row}>
      <span className={quiet}>Order 1042</span>
      <span className={quiet}>1,200 g</span>
    </p>
  </div>
);

const offers = [
  { name: "Free gift over ₹999", isOn: true },
  { name: "Members save 10%", isOn: true },
  { name: "Weekend sale", isOn: false },
];

export const OffersPreview = () => (
  <div className={`${box} bg-ground px-4.5 py-4`} aria-hidden="true">
    {offers.map(({ name, isOn }) => (
      <p key={name} className={row}>
        <b className="font-semibold">{name}</b>
        <em
          className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold not-italic ${isOn ? "bg-[#dff0e2] text-[#1b5e33]" : "bg-[#fbedc2] text-[#6a4d00]"}`}
        >
          {isOn ? "Enabled" : "Planned"}
        </em>
      </p>
    ))}
  </div>
);

const messages = {
  Email: "Hi John, thanks for your order! It is confirmed.",
  SMS: "Order 1042 is out for delivery. Your OTP is 4821.",
  WhatsApp: "Your order has been delivered. How did we do?",
};

export const MessagePreview = () => {
  const [channel, setChannel] = useState("Email");

  return (
    <div
      className="mb-5.5 flex h-[148px] flex-col gap-3 rounded-[14px] bg-ground px-3.5 py-2.5 text-sm leading-[1.3]"
      role="group"
      aria-label="Demo of message templates"
    >
      <div className="flex gap-0.5 border-b border-[#d9d9d5]">
        {Object.keys(messages).map((name) => (
          <button
            key={name}
            type="button"
            className="-mb-px h-10 border-b-[3px] border-transparent px-[9px] font-semibold text-[#5a5a5e] aria-pressed:border-ink aria-pressed:text-ink"
            aria-pressed={channel === name}
            onClick={() => setChannel(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <q
        className="rounded-2xl rounded-tl bg-white px-[13px] py-2.5 [quotes:none]"
        aria-live="polite"
      >
        {messages[channel]}
      </q>
    </div>
  );
};
