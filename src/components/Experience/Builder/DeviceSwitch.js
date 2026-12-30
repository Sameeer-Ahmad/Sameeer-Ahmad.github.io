import { devices } from "../../../data/builderDemo";
import Icon from "../Icon";
import { iconSize, segment, segments } from "./builderStyles";

const DeviceSwitch = ({ label, device, className = "", onChange }) => (
  <div className={`${segments} ${className}`} role="group" aria-label={label}>
    {devices.map((item) => (
      <button
        key={item.id}
        type="button"
        className={`${segment} min-w-10.5 md:min-w-11.5`}
        title={item.label}
        aria-label={item.label}
        aria-pressed={device === item.id}
        onClick={() => onChange(item.id)}
      >
        <Icon name={item.icon} className={iconSize} />
      </button>
    ))}
  </div>
);

export default DeviceSwitch;
