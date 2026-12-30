import { fieldLabel } from "./builderStyles";

const ListHeader = ({ title, action, disabled, onAction }) => (
  <div className="flex min-h-10.5 items-center justify-between">
    <p className={fieldLabel}>{title}</p>
    <button
      type="button"
      className="min-h-10.5 text-sm font-semibold enabled:hover:underline disabled:opacity-45"
      disabled={disabled}
      onClick={onAction}
    >
      {action}
    </button>
  </div>
);

export default ListHeader;
