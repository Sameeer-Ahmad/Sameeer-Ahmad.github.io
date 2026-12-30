import { formatDate, layoutTypes } from "../../../data/builderDemo";
import Icon from "../Icon";
import { iconSize, segment, segments } from "./builderStyles";
import ListHeader from "./ListHeader";
import RowButton from "./RowButton";
import SortableList from "./SortableList";

const PagePanel = ({
  layouts,
  timeline,
  isScheduled,
  device,
  selectedId,
  onSchedule,
  onNewTimeline,
  onDeleteTimeline,
  onAdd,
  onEdit,
  onChange,
}) => {
  const dates =
    timeline && `${formatDate(timeline.start)} to ${formatDate(timeline.end)}`;

  return (
    <>
      <div className={segments} role="group" aria-label="Timeline">
        <button
          type="button"
          className={segment}
          aria-pressed={!isScheduled}
          onClick={() => onSchedule(false)}
        >
          Current Time
        </button>
        <button
          type="button"
          className={segment}
          aria-pressed={isScheduled}
          onClick={() => (timeline ? onSchedule(true) : onNewTimeline())}
        >
          {dates || "+ Schedule"}
        </button>
      </div>
      {isScheduled && (
        <ListHeader
          title="Shown only on these dates"
          action="Delete Timeline"
          onAction={onDeleteTimeline}
        />
      )}
      <ListHeader
        title={`Layouts (${layouts.length})`}
        action="+ Add Layout"
        onAction={onAdd}
      />
      <SortableList
        items={layouts}
        selectedId={selectedId}
        getName={(layout) => layout.type}
        onReorder={onChange}
      >
        {(layout) => (
          <>
            <button
              type="button"
              className={`h-13 flex-1 truncate px-1 font-semibold hover:underline hover:underline-offset-4 ${layout.devices.includes(device) ? "" : "opacity-45"}`}
              onClick={() => onEdit(layout.id)}
            >
              {layout.type}
            </button>
            {layoutTypes[layout.type].group && (
              <RowButton
                label={`Delete ${layout.type}`}
                onClick={() =>
                  onChange(layouts.filter((other) => other !== layout))
                }
              >
                <Icon name="bin" className={iconSize} />
              </RowButton>
            )}
          </>
        )}
      </SortableList>
    </>
  );
};

export default PagePanel;
