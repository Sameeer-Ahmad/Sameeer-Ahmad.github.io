import { useState } from "react";
import { formatPrice } from "../../data/orderDemo";
import Icon from "./Icon";
import WindowBar from "./WindowBar";

const items = [
  { name: "Linen shirt", price: 1299, icon: "shirt" },
  { name: "Canvas bag", price: 899, icon: "bag" },
  { name: "Cotton cap", price: 499, icon: "cap" },
];

const StoreDemo = () => {
  const [cartCount, setCartCount] = useState(2);
  const title = (
    <>
      <small className="mr-1 text-sm font-medium text-soft">After</small>{" "}
      TypeScript and SSR
    </>
  );

  return (
    <div className="grid grid-cols-1">
      <div className="h-[70px] w-[62%] min-w-fit whitespace-nowrap rounded-t-2xl bg-[#ebf2fc] px-4.5 py-2.5">
        <small className="text-sm font-medium text-[#3d5069]">Before</small>{" "}
        <b className="font-semibold">Next.js theme</b>
      </div>
      <div
        className="-mt-6 overflow-hidden rounded-[18px] bg-white shadow-[0_14px_34px_rgb(20_45_85/0.18)] max-sm:-mx-2.5"
        role="group"
        aria-label="Demo of a store page"
      >
        <WindowBar title={title} />
        <div className="px-[13px] pb-3.5 pt-3 sm:px-4.5 sm:pb-4 sm:pt-3.5">
          <div className="flex items-center gap-3 text-sm">
            <strong className="tracking-[-0.02em] font-wide">My Store</strong>
            <span className="flex-1 truncate rounded-full bg-ground px-3.5 py-2 text-soft">
              Search products
            </span>
            <em className="whitespace-nowrap font-semibold not-italic">
              Cart{" "}
              <output className="ml-[3px] inline-grid h-[23px] min-w-[23px] place-items-center rounded-full bg-ink text-xs text-white">
                {cartCount}
              </output>
            </em>
          </div>
          <p className="mt-3 rounded-xl bg-[#e9e4da] px-4.5 py-[15px] text-xl font-bold leading-[1.1] tracking-[-0.03em] font-wide">
            New season, <br />
            new favourites
          </p>
          <ul className="mt-3 grid grid-cols-3 gap-[9px] sm:gap-3">
            {items.map(({ name, price, icon }) => (
              <li key={name}>
                <i className="grid h-[58px] place-items-center rounded-[10px] bg-ground">
                  <Icon name={icon} className="size-8 stroke-[1.5]" />
                </i>
                <b className="mt-2 block text-sm font-semibold leading-tight">
                  {name}
                </b>
                <div className="flex flex-col gap-x-2 gap-y-1 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <span>{formatPrice(price)}</span>
                  <button
                    type="button"
                    className="min-h-10 rounded-lg text-center text-sm font-semibold shadow-[inset_0_0_0_1px_#a9a9a5] hover:bg-ink hover:text-white sm:min-h-9 sm:px-[13px] sm:text-start"
                    aria-label={`Add ${name} to the cart`}
                    onClick={() => setCartCount(cartCount + 1)}
                  >
                    Add
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StoreDemo;
