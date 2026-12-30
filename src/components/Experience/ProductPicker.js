import { useState } from "react";
import {
  categoryColors,
  formatPrice,
  pastOrders,
  products,
} from "../../data/orderDemo";
import Icon from "./Icon";
import Stepper from "./Stepper";
import TwoLines from "./TwoLines";

const lists = ["Search", "Last 5 Orders", "Past Items", "Menu"];
const pastItems = pastOrders.flatMap((order) => order.items);

const ProductPicker = ({ quantities, onChange }) => {
  const [list, setList] = useState("Menu");
  const [category, setCategory] = useState("Pantry");
  const [searchText, setSearchText] = useState("");

  const isInList = (product) => {
    if (list === "Menu") return product.category === category;
    if (list === "Past Items") return pastItems.includes(product.name);
    return product.name.toLowerCase().includes(searchText.trim().toLowerCase());
  };
  const matches = products.filter(isInList);
  const shownProducts = list === "Search" ? matches.slice(0, 3) : matches;

  return (
    <>
      <div
        className="mt-1.5 flex justify-between border-b border-line sm:justify-start sm:gap-1"
        role="group"
        aria-label="Where to pick products from"
      >
        {lists.map((name) => (
          <button
            key={name}
            type="button"
            className="-mb-px min-h-11.5 whitespace-nowrap border-b-[3px] border-transparent px-[3px] text-sm font-semibold text-soft hover:text-ink aria-pressed:border-ink aria-pressed:text-ink sm:px-3.5 sm:text-base"
            aria-pressed={list === name}
            onClick={() => setList(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        className={`mb-6 mt-4 grid min-h-[224px] grid-cols-1 content-start ${list === "Menu" ? "gap-3 sm:grid-cols-[172px_1fr] sm:gap-4.5" : ""}`}
      >
        {list === "Menu" && (
          <div
            className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:grid sm:content-start sm:gap-1 sm:overflow-visible sm:border-r sm:border-line sm:pb-0 sm:pr-4"
            role="group"
            aria-label="Categories"
          >
            {Object.keys(categoryColors).map((name) => (
              <button
                key={name}
                type="button"
                className="flex min-h-11 flex-none items-center justify-between gap-2 rounded-lg px-[13px] font-medium shadow-[inset_0_0_0_1px_#dededb] hover:bg-ground aria-pressed:bg-cream aria-pressed:font-semibold sm:px-3 sm:shadow-none"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
                <span className="text-sm text-soft">
                  {
                    products.filter((product) => product.category === name)
                      .length
                  }
                </span>
              </button>
            ))}
          </div>
        )}
        {list === "Search" && (
          <label className="mb-3.5 flex min-h-12 cursor-pointer items-center gap-3 rounded-[10px] border border-edge px-3.5 focus-within:border-ink focus-within:shadow-[0_0_0_1px_theme(colors.ink)]">
            <Icon name="search" className="size-6 stroke-[1.5]" />
            <input
              className="h-11.5 flex-1 bg-transparent px-0.5 outline-none placeholder:text-soft"
              type="search"
              placeholder="Search products"
              aria-label="Search the sample products"
              autoComplete="off"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </label>
        )}
        {list === "Last 5 Orders" ? (
          <ul>
            {pastOrders.map((order) => (
              <li
                key={order.number}
                className="flex items-center gap-3.5 border-b border-line px-0.5 py-3"
              >
                <TwoLines title={`Order ${order.number}`} className="flex-1">
                  {order.date}, {order.items.join(", ")}
                </TwoLines>
                <button
                  type="button"
                  className="min-h-10.5 rounded-[9px] bg-ground px-4 font-semibold hover:bg-ink hover:text-white"
                  aria-label={`Reorder ${order.number}`}
                  onClick={() =>
                    order.items.forEach((name) => onChange(name, 1))
                  }
                >
                  Reorder
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul
            className={`grid grid-cols-1 content-start gap-2 sm:grid-cols-3 sm:gap-3 ${list === "Past Items" ? "2xl:grid-cols-5" : ""}`}
          >
            {shownProducts.map((product) => (
              <li
                key={product.name}
                className="relative flex items-center gap-3 rounded-xl border border-[#e0e0dc] bg-white py-2 pl-2 pr-2.5 sm:block sm:px-3 sm:pb-3 sm:pt-2.5"
                style={categoryColors[product.category]}
              >
                <i className="grid size-12 place-items-center rounded-[9px] bg-tint text-deep sm:h-[92px] sm:w-auto">
                  <Icon
                    name={product.icon}
                    className="size-7 stroke-[1.2] sm:size-11.5"
                  />
                </i>
                <Stepper
                  name={product.name}
                  quantity={quantities[product.name] || 0}
                  className="order-2 sm:absolute sm:right-4 sm:top-20"
                  onChange={onChange}
                />
                <p className="order-1 flex-1 leading-[1.3] sm:mt-[17px]">
                  <b className="block text-md font-semibold">{product.name}</b>
                  <em className="text-md font-semibold not-italic">
                    {formatPrice(product.price)}
                  </em>
                  {product.oldPrice && (
                    <s className="ml-1.5 text-sm text-soft">
                      {formatPrice(product.oldPrice)}
                    </s>
                  )}
                </p>
              </li>
            ))}
          </ul>
        )}
        {list === "Search" && shownProducts.length === 0 && (
          <p className="rounded-xl bg-ground px-3.5 py-5.5 leading-[1.3] text-soft">
            No sample product has that name.
          </p>
        )}
      </div>
    </>
  );
};

export default ProductPicker;
