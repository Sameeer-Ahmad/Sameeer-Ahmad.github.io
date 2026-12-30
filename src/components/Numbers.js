const Numbers = ({ items, className }) => (
  <dl
    className={`grid min-h-[118px] grid-cols-2 content-center items-start gap-x-4.5 gap-y-6 bg-ink px-5.5 py-7 text-center text-white lg:grid-cols-4 lg:gap-5 ${className}`}
  >
    {items.map(({ number, label }) => (
      <div key={label}>
        <dt className="text-[27px] font-bold leading-[1.1] tracking-[-0.02em] font-wide">
          {number}
        </dt>
        <dd className="text-sm text-mute">{label}</dd>
      </div>
    ))}
  </dl>
);

export default Numbers;
