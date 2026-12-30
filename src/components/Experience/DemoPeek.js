import { useRef, useState } from "react";

const closedClass =
  "relative h-[330px] overflow-hidden rounded-[18px] after:absolute after:inset-0 after:z-[5] after:bg-[linear-gradient(rgb(255_255_255/0)_35%,#fff_82%)]";

const DemoPeek = ({ name, children }) => {
  const [isOpen, setIsOpen] = useState(window.innerWidth > 700);
  const box = useRef();

  const openDemo = () => {
    setIsOpen(true);
    box.current.focus({ preventScroll: true });
  };

  return (
    <div
      className={`focus:outline-none max-sm:-mx-2.5 ${isOpen ? "" : closedClass}`}
      ref={box}
      tabIndex={-1}
    >
      <div inert={isOpen ? undefined : ""}>{children}</div>
      {!isOpen && (
        <button
          type="button"
          className="absolute inset-x-4 bottom-4.5 z-[6] min-h-13 rounded-xl bg-sun text-center font-semibold text-ink"
          aria-label={`Try the ${name} demo`}
          onClick={openDemo}
        >
          Try the demo
        </button>
      )}
    </div>
  );
};

export default DemoPeek;
