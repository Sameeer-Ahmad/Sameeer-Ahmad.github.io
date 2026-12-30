import { useRef, useState } from "react";
import { startProduct, tabs } from "../../../data/productDemo";
import { solidButton } from "../Builder/builderStyles";
import WindowBar from "../WindowBar";
import DetailsTab from "./DetailsTab";
import InventoryTab from "./InventoryTab";
import OtherTab from "./OtherTab";
import PhotosTab from "./PhotosTab";
import PricingTab from "./PricingTab";
import UnsavedDialog from "./UnsavedDialog";
import VariantsTab from "./VariantsTab";

const panels = {
  details: DetailsTab,
  variants: VariantsTab,
  photos: PhotosTab,
  pricing: PricingTab,
  inventory: InventoryTab,
  other: OtherTab,
};

const ProductDemo = () => {
  const [product, setProduct] = useState(startProduct);
  const [saved, setSaved] = useState(startProduct);
  const [openTab, setOpenTab] = useState(tabs[0]);
  const [nextTab, setNextTab] = useState(null);
  const [variantId, setVariantId] = useState(1);
  const form = useRef();

  const { variants } = product;
  const variant = variants.find(({ id }) => id === variantId) || variants[0];
  const isChanged = JSON.stringify(product) !== JSON.stringify(saved);
  const Panel = panels[openTab.id];

  const changeProduct = (values) => setProduct({ ...product, ...values });

  const changeVariant = (values) =>
    changeProduct({
      variants: variants.map((other) =>
        other === variant ? { ...variant, ...values } : other,
      ),
    });

  const isFormValid = () => form.current.reportValidity();

  const leaveTab = (tab) => {
    setOpenTab(tab);
    setNextTab(null);
  };

  const saveAndLeave = () => {
    if (form.current.checkValidity()) {
      setSaved(product);
      leaveTab(nextTab);
      return;
    }
    setNextTab(null);
    isFormValid();
  };

  const discardAndLeave = () => {
    setProduct(saved);
    leaveTab(nextTab);
  };

  return (
    <div
      className="relative overflow-hidden rounded-[18px] border border-[#dededb] bg-white"
      role="group"
      aria-label="Demo of a product page"
    >
      <WindowBar title="Edit Product" hint="Demo, change any tab and save" />
      <form
        className="flex min-w-0 flex-col xl:min-h-[650px]"
        ref={form}
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(product);
        }}
      >
        <div className="px-4 pt-4 sm:px-5.5">
          <p className="text-sm text-soft">Catalogue › Products</p>
          <p className="mt-1 truncate text-[23px] font-bold leading-[1.2] tracking-[-0.03em] font-wide">
            {product.brand} {product.name}
          </p>
        </div>
        <div
          className="flex h-[58px] flex-none gap-1 overflow-x-auto border-b border-line px-1.5 [scrollbar-width:none] sm:px-2.5"
          role="group"
          aria-label="Product tabs"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="flex-none whitespace-nowrap border-b-[3px] border-transparent px-3 pt-[3px] font-semibold text-soft hover:text-ink focus-visible:-outline-offset-4 aria-pressed:border-ink aria-pressed:text-ink"
              aria-pressed={tab === openTab}
              onClick={() =>
                isChanged && tab !== openTab ? setNextTab(tab) : leaveTab(tab)
              }
            >
              {tab.name}
              {tab.id === "variants" && ` · ${variants.length}`}
            </button>
          ))}
        </div>
        <div className="flex-1 px-4 pb-6 pt-5 sm:px-5.5">
          <Panel
            product={product}
            variants={variants}
            variant={variant}
            isFormValid={isFormValid}
            onSelect={(id) => isFormValid() && setVariantId(id)}
            onChange={changeProduct}
            onChangeVariant={changeVariant}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5 border-t border-line px-4 py-3.5 sm:px-5.5">
          <p
            className={`flex w-full items-center gap-[9px] text-sm leading-tight text-soft before:size-2 before:flex-none before:rounded-full sm:w-auto ${isChanged ? "before:bg-[#d99a06]" : "before:bg-[#2f8a50]"}`}
            aria-live="polite"
          >
            {isChanged
              ? `Unsaved changes on ${openTab.name}`
              : "All changes saved"}
          </p>
          <button
            type="button"
            className="ml-auto min-h-11 rounded-[9px] px-4 text-center font-semibold enabled:hover:bg-ground disabled:opacity-45"
            disabled={!isChanged}
            onClick={() => setProduct(saved)}
          >
            Discard
          </button>
          <button className={solidButton} disabled={!isChanged}>
            Save
          </button>
        </div>
      </form>
      {nextTab && (
        <UnsavedDialog
          tabName={openTab.name}
          onSave={saveAndLeave}
          onDiscard={discardAndLeave}
          onClose={() => setNextTab(null)}
        />
      )}
    </div>
  );
};

export default ProductDemo;
