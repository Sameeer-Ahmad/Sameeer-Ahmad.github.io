import Icon from "../Icon";
import { iconSize } from "./builderStyles";
import ListHeader from "./ListHeader";
import RowButton from "./RowButton";
import SortableList from "./SortableList";

const MAX_LINKS = 6;

const LinkList = ({ title, links, onChange }) => {
  const addLink = () => {
    const id = Math.max(0, ...links.map((link) => link.id)) + 1;
    onChange([...links, { id, name: "New Link" }]);
  };

  const renameLink = (link, name) =>
    onChange(
      links.map((other) => (other === link ? { ...link, name } : other)),
    );

  return (
    <>
      <ListHeader
        title={`${title} (${links.length})`}
        action="+ Add Link"
        disabled={links.length === MAX_LINKS}
        onAction={addLink}
      />
      <SortableList
        items={links}
        getName={(link) => link.name || "link"}
        onReorder={onChange}
      >
        {(link) => (
          <>
            <input
              className="h-13 w-full flex-1 rounded-lg bg-transparent px-1 font-semibold focus-visible:-outline-offset-2"
              type="text"
              aria-label="Link name"
              maxLength="18"
              autoComplete="off"
              value={link.name}
              onChange={(event) => renameLink(link, event.target.value)}
            />
            <RowButton
              label={`Delete ${link.name || "link"}`}
              onClick={() => onChange(links.filter((other) => other !== link))}
            >
              <Icon name="bin" className={iconSize} />
            </RowButton>
          </>
        )}
      </SortableList>
    </>
  );
};

export default LinkList;
