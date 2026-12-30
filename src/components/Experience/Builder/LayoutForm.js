import { devices } from "../../../data/builderDemo";
import { demoHeading } from "../../../styles";
import Icon from "../Icon";
import {
  choice,
  choiceIcon,
  fieldLabel,
  segment,
  segments,
  solidButton,
  textField,
} from "./builderStyles";

const LayoutForm = ({ layout, onChange, onDone }) => {
  const toggleDevice = (id) =>
    onChange({
      devices: layout.devices.includes(id)
        ? layout.devices.filter((other) => other !== id)
        : [...layout.devices, id],
    });

  return (
    <form
      className="grid gap-4.5"
      onSubmit={(event) => {
        event.preventDefault();
        onDone();
      }}
    >
      <p className={demoHeading}>{layout.type}</p>
      <label className={fieldLabel}>
        Title
        <input
          className={`${textField} h-11.5`}
          type="text"
          maxLength="36"
          autoComplete="off"
          value={layout.title}
          onChange={(event) => onChange({ title: event.target.value })}
        />
      </label>
      {layout.text !== undefined && (
        <label className={fieldLabel}>
          Text
          <textarea
            className={`${textField} resize-none py-2.5 leading-[1.4]`}
            rows="3"
            maxLength="90"
            value={layout.text}
            onChange={(event) => onChange({ text: event.target.value })}
          />
        </label>
      )}
      {layout.display && (
        <div role="group" aria-label="Layout type">
          <p className={fieldLabel}>Layout Type</p>
          <div className={`${segments} mt-1.5`}>
            {["Grid", "Scroller"].map((display) => (
              <button
                key={display}
                type="button"
                className={segment}
                aria-pressed={layout.display === display}
                onClick={() => onChange({ display })}
              >
                {display}
              </button>
            ))}
          </div>
        </div>
      )}
      <div role="group" aria-label="Visible on">
        <p className={fieldLabel}>Visible On</p>
        <div className="mt-1.5 flex gap-1.5">
          {devices.map(({ id, label, icon }) => (
            <button
              key={id}
              type="button"
              className={choice}
              title={label}
              aria-label={label}
              aria-pressed={layout.devices.includes(id)}
              onClick={() => toggleDevice(id)}
            >
              <Icon name={icon} className={choiceIcon} />
            </button>
          ))}
        </div>
      </div>
      <button className={solidButton}>Done</button>
    </form>
  );
};

export default LayoutForm;
