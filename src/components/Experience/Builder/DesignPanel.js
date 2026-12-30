import { useState } from "react";
import { fonts, presets } from "../../../data/builderDemo";
import { fieldLabel, pickable, segment, segments } from "./builderStyles";

const colorRow = `flex items-center justify-between ${fieldLabel}`;
const colorInput =
  "h-[38px] w-14 cursor-pointer rounded-[9px] border border-edge bg-white p-[3px]";

const DesignPanel = ({ design, onChange }) => {
  const [section, setSection] = useState("Presets");

  return (
    <>
      <div className={segments} role="group" aria-label="Design settings">
        {["Presets", "Tokens"].map((name) => (
          <button
            key={name}
            type="button"
            className={segment}
            aria-pressed={section === name}
            onClick={() => setSection(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {section === "Presets" ? (
        <>
          <p className="mb-3.5 mt-2.5 text-sm leading-[1.4] text-soft">
            A ready-made colour set for the store. Pick one, then fine-tune it
            in Tokens.
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {presets.map((preset) => (
              <button
                key={preset.name}
                type="button"
                className={`grid gap-2.5 rounded-[10px] px-3 pb-3 pt-3.5 text-sm font-semibold leading-[1.2] ${pickable}`}
                aria-pressed={design.name === preset.name}
                onClick={() => onChange(preset)}
              >
                <span className="flex gap-[5px]">
                  {[preset.main, preset.second, preset.wash].map((color) => (
                    <i
                      key={color}
                      className="size-6.5 rounded-full border border-black/[0.12]"
                      style={{ background: color }}
                    ></i>
                  ))}
                </span>
                {preset.name}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="grid gap-4.5">
          <p className={`${fieldLabel} mt-2.5 leading-[1.4]`}>
            Colours, fonts, product cards and corners of the store.
          </p>
          <label className={colorRow}>
            Primary Colour
            <input
              className={colorInput}
              type="color"
              value={design.main}
              onChange={(event) =>
                onChange({ name: "", main: event.target.value })
              }
            />
          </label>
          <label className={colorRow}>
            Secondary Colour
            <input
              className={colorInput}
              type="color"
              value={design.second}
              onChange={(event) =>
                onChange({ name: "", second: event.target.value })
              }
            />
          </label>
          <div role="group" aria-label="Font">
            <p className={fieldLabel}>Font</p>
            <div className={`${segments} mt-1.5`}>
              {Object.keys(fonts).map((font) => (
                <button
                  key={font}
                  type="button"
                  className={segment}
                  aria-pressed={design.font === font}
                  style={{ fontFamily: fonts[font] }}
                  onClick={() => onChange({ font })}
                >
                  {font}
                </button>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Product cards">
            <p className={fieldLabel}>Product Cards</p>
            <div className={`${segments} mt-1.5`}>
              {["Left", "Centre"].map((cards) => (
                <button
                  key={cards}
                  type="button"
                  className={segment}
                  aria-pressed={design.cards === cards}
                  onClick={() => onChange({ cards })}
                >
                  {cards}
                </button>
              ))}
            </div>
          </div>
          <label className={fieldLabel}>
            Corners, {design.corners}px
            <input
              className="mt-1 block h-8 w-full accent-ink"
              type="range"
              min="0"
              max="24"
              value={design.corners}
              onChange={(event) =>
                onChange({ corners: Number(event.target.value) })
              }
            />
          </label>
        </div>
      )}
    </>
  );
};

export default DesignPanel;
