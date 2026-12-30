import { themes } from "../../../data/builderDemo";
import { pickable, thumb } from "./builderStyles";
import StorePreview from "./StorePreview";

const badge = "rounded-full px-2 py-[3px] text-[12px] not-italic leading-[1.3]";

const ThemePanel = ({ draft, liveThemeName, onUseTheme }) => (
  <>
    <p className="mb-3.5 mt-2.5 text-sm leading-[1.4] text-soft">
      Pick a theme to see it in the preview. Customers see it after you publish.
    </p>
    <div className="grid grid-cols-2 gap-3">
      {themes.map(({ name, design }) => (
        <button
          key={name}
          type="button"
          className={`rounded-xl px-1.5 pb-2.5 pt-1.5 font-semibold ${pickable}`}
          aria-pressed={draft.themeName === name}
          onClick={() => onUseTheme(name, design)}
        >
          <span
            className={`${thumb} aspect-square items-start`}
            aria-hidden="true"
          >
            <StorePreview
              draft={{ ...draft, themeName: name, design }}
              layouts={draft.pages.home.layouts}
              device="desktop"
              textSize="text-[2.3cqw]"
            />
          </span>
          <span className="flex items-center justify-between px-1.5 pt-2.5 text-sm">
            {name}
            {name === liveThemeName && (
              <em className={`${badge} bg-[#dff0e2] text-[#1b5e33]`}>Live</em>
            )}
            {name !== liveThemeName && name === draft.themeName && (
              <em className={`${badge} bg-[#fbeab6] text-[#5c4405]`}>
                In Draft
              </em>
            )}
          </span>
        </button>
      ))}
    </div>
  </>
);

export default ThemePanel;
