import { demoHeading } from "../../../styles";
import { solidButton } from "../Builder/builderStyles";
import RowButton from "../Builder/RowButton";
import Popup from "../Popup";

const UnsavedDialog = ({ tabName, onSave, onDiscard, onClose }) => (
  <Popup label="Unsaved changes" className="p-4" onClose={onClose}>
    <div className="w-[min(430px,100%)] rounded-2xl bg-white p-5.5">
      <div className="flex items-center justify-between">
        <p className={demoHeading}>Unsaved changes</p>
        <RowButton label="Close" onClick={onClose}>
          ×
        </RowButton>
      </div>
      <p className="mb-5 mt-1 text-md leading-[1.45] text-soft">
        You have unsaved changes on {tabName}. Save them before you move on?
      </p>
      <div className="flex justify-end gap-2.5">
        <button
          type="button"
          className="min-h-11 rounded-[9px] border border-ink px-5.5 text-center font-semibold hover:bg-ground"
          onClick={onDiscard}
        >
          Discard
        </button>
        <button
          type="button"
          className={solidButton}
          autoFocus
          onClick={onSave}
        >
          Save
        </button>
      </div>
    </div>
  </Popup>
);

export default UnsavedDialog;
