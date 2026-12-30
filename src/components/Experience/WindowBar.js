const dot = "size-[9px] rounded-full bg-[#cfcfcb]";

const WindowBar = ({ title, hint, hintClass = "" }) => (
  <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-0.5 border-b border-line bg-ground px-4 py-1.5 sm:flex-nowrap sm:gap-3.5 sm:px-5">
    <span className="flex gap-1.5">
      <i className={dot}></i>
      <i className={dot}></i>
      <i className={dot}></i>
    </span>
    <b className="font-semibold">{title}</b>
    {hint && (
      <em className={`ml-auto text-sm not-italic text-soft ${hintClass}`}>
        {hint}
      </em>
    )}
  </div>
);

export default WindowBar;
