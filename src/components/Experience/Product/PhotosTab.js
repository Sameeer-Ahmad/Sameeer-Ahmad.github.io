import { useState } from "react";
import { getVariantName, photoColors } from "../../../data/productDemo";
import RowButton from "../Builder/RowButton";
import { iconSize } from "../Builder/builderStyles";
import Icon from "../Icon";
import { chip } from "./productStyles";
import VariantStrip from "./VariantStrip";

const photoGrid = "grid grid-cols-2 gap-3.5 sm:grid-cols-4";

const Photo = ({ name, caption, children }) => (
  <li>
    <i
      className="grid h-[118px] place-items-center rounded-xl bg-tint text-deep"
      style={photoColors[name]}
    >
      <Icon name={name} className="size-13 stroke-[1.3]" />
    </i>
    <div className="mt-1 flex min-h-10 items-center justify-between text-sm text-soft">
      {caption}
      {children}
    </div>
  </li>
);

const PhotosTab = ({ variants, variant, onSelect, onChangeVariant }) => {
  const [showsAll, setShowsAll] = useState(true);
  const { photos } = variant;
  const newPhoto = Object.keys(photoColors).find(
    (name) => !photos.includes(name),
  );

  const showVariant = (id) => {
    setShowsAll(false);
    onSelect(id);
  };

  return (
    <>
      <VariantStrip
        variants={variants}
        selectedId={showsAll ? null : variant.id}
        onSelect={showVariant}
      >
        <button
          type="button"
          className={chip}
          aria-pressed={showsAll}
          onClick={() => setShowsAll(true)}
        >
          All Images
        </button>
      </VariantStrip>
      {showsAll ? (
        <ul className={photoGrid}>
          {variants.flatMap((item) =>
            item.photos.map((name) => (
              <Photo
                key={`${item.id}-${name}`}
                name={name}
                caption={getVariantName(item)}
              />
            )),
          )}
        </ul>
      ) : (
        <ul className={photoGrid}>
          {photos.map((name, index) => (
            <Photo
              key={name}
              name={name}
              caption={index ? `Photo ${index + 1}` : "Main photo"}
            >
              <RowButton
                label={`Delete photo ${index + 1}`}
                onClick={() =>
                  onChangeVariant({
                    photos: photos.filter((other) => other !== name),
                  })
                }
              >
                <Icon name="bin" className={iconSize} />
              </RowButton>
            </Photo>
          ))}
          {newPhoto && (
            <li>
              <button
                type="button"
                className="h-[118px] w-full rounded-xl border border-dashed border-[#a9a9a5] text-center text-sm font-semibold hover:border-ink"
                onClick={() =>
                  onChangeVariant({ photos: [...photos, newPhoto] })
                }
              >
                + Add Photo
              </button>
            </li>
          )}
        </ul>
      )}
    </>
  );
};

export default PhotosTab;
