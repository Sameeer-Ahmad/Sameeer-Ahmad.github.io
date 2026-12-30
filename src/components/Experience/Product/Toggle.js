const Toggle = ({ label, isOn, onChange }) => (
  <label className="flex min-h-11 items-center gap-3 font-semibold">
    <input
      className="size-5 flex-none accent-ink"
      type="checkbox"
      checked={isOn}
      onChange={(event) => onChange(event.target.checked)}
    />
    {label}
  </label>
);

export default Toggle;
