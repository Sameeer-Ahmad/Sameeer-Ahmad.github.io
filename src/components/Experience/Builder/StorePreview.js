import { fonts, themes } from "../../../data/builderDemo";
import Icon from "../Icon";
import StoreLayout from "./StoreLayout";
import { storeIcon } from "./storeStyles";

const headers = {
  classic: {
    bar: "",
    name: "text-[1.35em]",
    search: "flex-1 bg-[#f2f2f0] px-[1em]",
  },
  centre: {
    bar: "flex-wrap justify-between border-b border-[#e2e0da]",
    name: "-order-1 w-full text-center text-[1.9em] font-normal slim:w-auto",
    search: "flex-[0_1_18em]",
  },
  bold: {
    bar: "bg-main text-white",
    name: "text-[1.35em]",
    search: "flex-1 bg-white px-[1em]",
  },
};

export const StoreFrame = ({ draft, device, textSize = "", children }) => {
  const { main, second, wash, font, corners } = draft.design;

  return (
    <div
      className={`cursor-default leading-[1.35] text-[#17181a] ${textSize} ${device === "desktop" ? "" : "slim"}`}
      style={{
        "--main": main,
        "--second": second,
        "--wash": wash,
        "--round": `${corners / 16}em`,
        fontFamily: fonts[font],
      }}
    >
      {children}
    </div>
  );
};

const StorePart = ({ id, name, className, selectedId, onSelect, children }) => {
  const isSelected = id === selectedId;

  return (
    <div
      data-layout={id}
      className={`relative hover:z-[1] ${isSelected ? "z-[1]" : ""} ${className}`}
    >
      {onSelect && (
        <button
          type="button"
          className={`group absolute inset-0 z-[2] w-full hover:shadow-[inset_0_0_0_2px_theme(colors.ink)] focus-visible:-outline-offset-4 ${isSelected ? "shadow-[inset_0_0_0_2px_theme(colors.ink)]" : ""}`}
          aria-label={`Edit ${name}`}
          onClick={() => onSelect(id)}
        >
          <span
            className={`absolute right-0 top-0 rounded-bl-lg bg-ink px-2.5 pb-1 pt-[3px] font-sans text-[13px] font-semibold leading-[1.4] text-white group-hover:opacity-100 ${isSelected ? "" : "opacity-0"}`}
          >
            {name}
          </span>
        </button>
      )}
      {children}
    </div>
  );
};

const StorePreview = ({
  draft,
  layouts,
  device,
  textSize,
  openTabId,
  selectedId,
  onOpenTab,
  onSelect,
}) => {
  const { navigation, footer, themeName } = draft;
  const { header } = themes.find((theme) => theme.name === themeName);
  const { bar, name, search } = headers[header];

  return (
    <StoreFrame draft={draft} device={device} textSize={textSize}>
      <div
        className={`flex items-center gap-[1.4em] px-[1.6em] py-[0.95em] slim:flex-wrap slim:justify-between slim:gap-[0.8em] slim:px-[1.1em] slim:pb-[0.9em] slim:pt-[1em] ${bar}`}
      >
        <strong className={`whitespace-nowrap tracking-[-0.02em] ${name}`}>
          My Store
        </strong>
        <span
          className={`flex items-center gap-[0.6em] rounded-store py-[0.55em] text-soft slim:order-1 slim:flex-[1_0_100%] slim:py-[0.6em] ${search}`}
        >
          <Icon name="search" className={storeIcon} /> Search products
        </span>
        <em className="flex items-center gap-[0.5em] font-semibold not-italic">
          <Icon name="cart" className={storeIcon} /> Cart
        </em>
      </div>
      <StorePart
        id="navigation"
        name="Navigation"
        className="px-[1.6em] py-[0.7em] slim:px-[1.1em]"
        selectedId={selectedId}
        onSelect={onSelect}
      >
        <ul
          className={`flex min-h-[1.35em] gap-[1.8em] overflow-hidden whitespace-nowrap font-semibold slim:gap-[1.4em] ${header === "centre" ? "justify-center slim:justify-start" : ""}`}
        >
          {navigation.map((link) => (
            <li key={link.id}>{link.name}</li>
          ))}
        </ul>
      </StorePart>
      {layouts
        .filter((layout) => layout.devices.includes(device))
        .map((layout) => (
          <StorePart
            key={layout.id}
            id={layout.id}
            name={layout.type}
            className="px-[1.6em] py-[0.9em] slim:px-[1.1em] slim:py-[0.8em]"
            selectedId={selectedId}
            onSelect={onSelect}
          >
            <StoreLayout
              layout={layout}
              draft={draft}
              device={device}
              openTabId={openTabId}
              onOpenTab={onOpenTab}
            />
          </StorePart>
        ))}
      <StorePart
        id="footer"
        name="Footer"
        className="mt-[1em] bg-wash px-[1.6em] py-[1.6em] slim:px-[1.1em]"
        selectedId={selectedId}
        onSelect={onSelect}
      >
        <div className="grid grid-cols-2 gap-[2em] slim:grid-cols-1 slim:gap-[1.1em]">
          <div>
            <b className="text-[1.15em]">My Store</b>
            <p className="mt-[0.5em] max-w-[24em] text-soft">{footer.text}</p>
          </div>
          <ul className="grid grid-cols-2 content-start gap-x-[1em] gap-y-[0.6em] font-semibold">
            {footer.links.map((link) => (
              <li key={link.id}>{link.name}</li>
            ))}
          </ul>
        </div>
      </StorePart>
    </StoreFrame>
  );
};

export default StorePreview;
