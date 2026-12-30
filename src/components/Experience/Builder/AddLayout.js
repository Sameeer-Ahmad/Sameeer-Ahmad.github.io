import { useState } from "react";
import { createLayout, layoutTypes } from "../../../data/builderDemo";
import { thumb } from "./builderStyles";
import RowButton from "./RowButton";
import StoreLayout from "./StoreLayout";
import { StoreFrame } from "./StorePreview";

const groups = ["E-commerce", "Banners", "Content"];

const AddLayout = ({ draft, page, layouts, onAdd, onClose }) => {
  const [group, setGroup] = useState(groups[0]);
  const canAddHero =
    page.id === "home" && !layouts.some(({ type }) => type === "Hero Banner");
  const types = Object.keys(layoutTypes).filter(
    (type) =>
      layoutTypes[type].group === group &&
      (type !== "Hero Banner" || canAddHero),
  );

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-3 md:absolute md:z-[5] md:p-5"
      role="dialog"
      aria-label="Add New Layout"
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="grid h-[min(640px,100%)] w-[min(900px,100%)] grid-cols-1 grid-rows-[auto_auto_minmax(0,1fr)] overflow-hidden rounded-2xl bg-white md:h-[min(560px,100%)] md:grid-cols-[180px_minmax(0,1fr)] md:grid-rows-[auto_minmax(0,1fr)]">
        <div className="col-span-full flex items-center justify-between border-b border-line py-3.5 pl-6 pr-4 leading-[1.3]">
          <p>
            <b className="block text-lg font-semibold">Add New Layout</b>
            <span className="text-sm text-soft">
              Adds to the {page.name} page at position {layouts.length + 1}
            </span>
          </p>
          <RowButton label="Close" autoFocus onClick={onClose}>
            ×
          </RowButton>
        </div>
        <div
          className="flex border-b border-line md:block md:border-b-0 md:border-r md:py-2.5"
          role="group"
          aria-label="Layout groups"
        >
          {groups.map((name) => (
            <button
              key={name}
              type="button"
              className="block h-11.5 w-full text-center font-semibold text-soft hover:text-ink aria-pressed:bg-cream aria-pressed:text-ink md:px-6 md:text-start"
              aria-pressed={group === name}
              onClick={() => setGroup(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] content-start gap-3.5 overflow-y-auto bg-ground p-4">
          {types.map((type) => (
            <button
              key={type}
              type="button"
              className="rounded-xl bg-white px-2 pb-3 pt-2 text-center font-semibold shadow-[inset_0_0_0_1px_#dededb] hover:shadow-[inset_0_0_0_2px_theme(colors.ink)]"
              onClick={() => onAdd(type)}
            >
              <span
                className={`${thumb} mb-2.5 aspect-[16/11] items-center`}
                aria-hidden="true"
              >
                <StoreFrame
                  draft={draft}
                  device="desktop"
                  textSize="text-[2.7cqw]"
                >
                  <StoreLayout
                    layout={createLayout(type)}
                    draft={draft}
                    device="desktop"
                  />
                </StoreFrame>
              </span>
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AddLayout;
