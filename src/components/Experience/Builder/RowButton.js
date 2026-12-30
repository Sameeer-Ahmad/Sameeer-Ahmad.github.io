const RowButton = ({ label, children, ...button }) => (
  <button
    type="button"
    className="grid size-11 place-items-center rounded-lg text-[26px] font-semibold leading-none enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-45 md:size-10"
    aria-label={label}
    {...button}
  >
    {children}
  </button>
);

export default RowButton;
