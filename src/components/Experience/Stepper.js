const Stepper = ({ name, quantity, className, onChange }) => {
  const button =
    "size-10 place-items-center rounded-lg text-xl font-semibold leading-none hover:bg-ink hover:text-white sm:size-[38px]";

  return (
    <div
      className={`flex items-center rounded-[9px] border border-ink bg-white ${className}`}
    >
      <button
        type="button"
        className={`${button} ${quantity ? "grid" : "hidden"}`}
        aria-label={`Remove one ${name}`}
        onClick={() => onChange(name, -1)}
      >
        −
      </button>
      <output
        className={`min-w-5 text-center font-semibold tabular-nums ${quantity ? "" : "hidden"}`}
      >
        {quantity}
      </output>
      <button
        type="button"
        className={`${button} grid`}
        aria-label={`Add one ${name}`}
        onClick={() => onChange(name, 1)}
      >
        +
      </button>
    </div>
  );
};

export default Stepper;
