import { useState } from "react";

const SortableList = ({ items, selectedId, getName, onReorder, children }) => {
  const [heldId, setHeldId] = useState(null);

  const moveItem = (id, position) => {
    const item = items.find((other) => other.id === id);
    if (position < 0 || position >= items.length || items[position] === item)
      return;
    const nextItems = items.filter((other) => other !== item);
    nextItems.splice(position, 0, item);
    onReorder(nextItems);
  };

  const moveWithKeys = (event, id, position) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    moveItem(id, position + step);
  };

  const startDrag = (event, id) => {
    event.currentTarget.closest("ul").setPointerCapture(event.pointerId);
    setHeldId(id);
  };

  const drag = (event) => {
    if (!heldId) return;
    const position = [...event.currentTarget.children].findIndex((row) => {
      const { top, bottom } = row.getBoundingClientRect();
      return event.clientY > top && event.clientY < bottom;
    });
    moveItem(heldId, position);
  };

  return (
    <ul onPointerMove={drag} onLostPointerCapture={() => setHeldId(null)}>
      {items.map((item, position) => (
        <li
          key={item.id}
          className={`flex items-center border-b border-line ${item.id === selectedId ? "bg-cream" : "bg-white"} ${item.id === heldId ? "relative shadow-[0_8px_20px_rgb(0_0_0/0.2)]" : ""}`}
        >
          <button
            type="button"
            className="grid h-13 w-10 cursor-grab touch-none place-items-center md:w-8"
            aria-label={`Move ${getName(item)}, use the up and down arrow keys`}
            onPointerDown={(event) => startDrag(event, item.id)}
            onKeyDown={(event) => moveWithKeys(event, item.id, position)}
          >
            <svg
              className="h-[15px] w-[9px] stroke-current stroke-[2.6] opacity-55 [stroke-linecap:round]"
              viewBox="0 0 10 16"
              aria-hidden="true"
            >
              <path d="M2 2h.01M8 2h.01M2 8h.01M8 8h.01M2 14h.01M8 14h.01" />
            </svg>
          </button>
          {children(item)}
        </li>
      ))}
    </ul>
  );
};

export default SortableList;
