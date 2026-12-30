import { useState } from "react";
import { demoHeading } from "../../../styles";
import { fieldLabel, solidButton, textField } from "./builderStyles";

const dayFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString("en-CA");
};

const TimelineForm = ({ pageName, onCreate }) => {
  const [start, setStart] = useState(dayFromNow(7));
  const [end, setEnd] = useState(dayFromNow(13));

  return (
    <form
      className="grid gap-4.5"
      onSubmit={(event) => {
        event.preventDefault();
        onCreate({ start, end });
      }}
    >
      <p className={demoHeading}>New Timeline</p>
      <p className={`${fieldLabel} leading-[1.4]`}>
        Show a different set of layouts on the {pageName} page for a few days.
      </p>
      <label className={fieldLabel}>
        Start Date
        <input
          className={`${textField} h-11.5`}
          type="date"
          required
          value={start}
          onChange={(event) => setStart(event.target.value)}
        />
      </label>
      <label className={fieldLabel}>
        End Date
        <input
          className={`${textField} h-11.5`}
          type="date"
          required
          min={start}
          value={end}
          onChange={(event) => setEnd(event.target.value)}
        />
      </label>
      <button className={solidButton}>Create</button>
    </form>
  );
};

export default TimelineForm;
