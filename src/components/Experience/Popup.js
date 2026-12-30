import { useEffect, useState } from "react";

const Popup = ({ label, className, onClose, children }) => {
  const [opener] = useState(document.activeElement);

  useEffect(
    () => () => {
      if (document.activeElement === document.body)
        opener.focus({ preventScroll: true });
    },
    [opener],
  );

  const handleKeys = (event) => {
    if (event.key === "Escape") onClose();
    if (event.key !== "Tab") return;
    event.preventDefault();
    const buttons = [...event.currentTarget.querySelectorAll("button")];
    const step = event.shiftKey ? -1 : 1;
    const next = buttons.indexOf(document.activeElement) + step;
    buttons.at(next % buttons.length).focus();
  };

  return (
    <div
      className={`fixed inset-0 z-50 grid place-items-center bg-ink/50 focus:outline-none md:absolute md:z-[5] ${className}`}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={handleKeys}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {children}
    </div>
  );
};

export default Popup;
