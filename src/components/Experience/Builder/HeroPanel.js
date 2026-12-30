import { useState } from "react";
import {
  bannerColors,
  bannerIcons,
  newHeroTab,
} from "../../../data/builderDemo";
import { demoHeading } from "../../../styles";
import Icon from "../Icon";
import {
  choice,
  choiceIcon,
  fieldLabel,
  iconSize,
  solidButton,
  textField,
} from "./builderStyles";
import DeviceSwitch from "./DeviceSwitch";
import ListHeader from "./ListHeader";
import RowButton from "./RowButton";
import SortableList from "./SortableList";

const MAX_TABS = 4;

const getName = (tab) => tab.name || newHeroTab.name;

const HeroPanel = ({
  tabs,
  openTabId,
  device,
  onDevice,
  onOpenTab,
  onChange,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const openTab = tabs.find((tab) => tab.id === openTabId) || tabs[0];

  const changeTab = (values) =>
    onChange(
      tabs.map((tab) => (tab === openTab ? { ...tab, ...values } : tab)),
    );

  const editTab = (id) => {
    onOpenTab(id);
    setIsEditing(true);
  };

  const addTab = () => {
    const id = Math.max(...tabs.map((tab) => tab.id)) + 1;
    onChange([...tabs, { ...newHeroTab, id }]);
    editTab(id);
  };

  if (isEditing) {
    return (
      <form
        className="grid gap-4.5"
        onSubmit={(event) => {
          event.preventDefault();
          setIsEditing(false);
        }}
      >
        <p className={demoHeading}>Edit Banner</p>
        <label className={fieldLabel}>
          Tab Name
          <input
            className={`${textField} h-11.5`}
            type="text"
            maxLength="14"
            autoComplete="off"
            value={openTab.name}
            onChange={(event) => changeTab({ name: event.target.value })}
          />
        </label>
        <label className={fieldLabel}>
          Banner Text
          <input
            className={`${textField} h-11.5`}
            type="text"
            maxLength="34"
            autoComplete="off"
            value={openTab.text}
            onChange={(event) => changeTab({ text: event.target.value })}
          />
        </label>
        <div role="group" aria-label="Tab icon">
          <p className={fieldLabel}>Tab Icon</p>
          <div className="mt-1.5 flex gap-1.5">
            {bannerIcons.map((icon) => (
              <button
                key={icon}
                type="button"
                className={choice}
                aria-label={icon}
                aria-pressed={openTab.icon === icon}
                onClick={() => changeTab({ icon })}
              >
                <Icon name={icon} className={choiceIcon} />
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-label="Banner for each device">
          <p className={fieldLabel}>Banner per Device</p>
          <DeviceSwitch
            label="Device for this banner"
            className="mt-1.5"
            device={device}
            onChange={onDevice}
          />
          <div className="mt-1.5 flex gap-1.5">
            {bannerColors.map(({ name, back }) => (
              <button
                key={name}
                type="button"
                className={choice}
                aria-label={`${name} banner`}
                aria-pressed={openTab.banners[device] === name}
                style={{ background: back }}
                onClick={() =>
                  changeTab({ banners: { ...openTab.banners, [device]: name } })
                }
              />
            ))}
          </div>
        </div>
        <button className={solidButton}>Done</button>
      </form>
    );
  }

  return (
    <>
      <ListHeader
        title={`Tabs (${tabs.length})`}
        action="+ Add Tab"
        disabled={tabs.length === MAX_TABS}
        onAction={addTab}
      />
      <SortableList
        items={tabs}
        selectedId={openTab.id}
        getName={getName}
        onReorder={onChange}
      >
        {(tab) => (
          <>
            <button
              type="button"
              className="h-13 flex-1 truncate px-1 font-semibold hover:underline hover:underline-offset-4"
              aria-pressed={tab === openTab}
              onClick={() => onOpenTab(tab.id)}
            >
              {getName(tab)}
            </button>
            <RowButton
              label={`Edit ${getName(tab)}`}
              onClick={() => editTab(tab.id)}
            >
              <Icon name="pen" className={iconSize} />
            </RowButton>
            <RowButton
              label={`Delete ${getName(tab)}`}
              disabled={tabs.length === 1}
              onClick={() => onChange(tabs.filter((other) => other !== tab))}
            >
              <Icon name="bin" className={iconSize} />
            </RowButton>
          </>
        )}
      </SortableList>
    </>
  );
};

export default HeroPanel;
