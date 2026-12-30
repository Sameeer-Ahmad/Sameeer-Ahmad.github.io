const Crumb = ({ children, ...button }) => (
  <button
    type="button"
    className="flex min-h-10 gap-2 text-sm font-semibold text-soft hover:text-ink"
    {...button}
  >
    <span aria-hidden="true">‹</span> {children}
  </button>
);

export default Crumb;
