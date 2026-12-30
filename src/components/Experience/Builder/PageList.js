import { pages } from "../../../data/builderDemo";
import Icon from "../Icon";
import { fieldLabel, iconSize } from "./builderStyles";

const groups = [
  { name: "Store", items: pages },
  {
    name: "General",
    items: [
      { id: "navigation", name: "Navigation", icon: "menu" },
      { id: "footer", name: "Footer", icon: "footer" },
    ],
  },
];

const PageList = ({ onOpen }) =>
  groups.map(({ name, items }) => (
    <div key={name} className="mb-4.5" role="group" aria-label={name}>
      <p className={`${fieldLabel} flex min-h-10.5 items-center`}>{name}</p>
      <ul className="border-t border-line">
        {items.map((item) => (
          <li key={item.id} className="border-b border-line">
            <button
              type="button"
              className="flex min-h-13 w-full items-center gap-3 px-1 font-semibold hover:bg-ground"
              onClick={() => onOpen(item.id)}
            >
              <Icon name={item.icon} className={iconSize} />
              {item.name}
              <span className="ml-auto pr-1 text-soft" aria-hidden="true">
                ›
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  ));

export default PageList;
