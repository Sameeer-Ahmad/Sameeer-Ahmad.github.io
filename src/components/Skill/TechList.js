import techIcons from "../../data/techIcons";

const TechList = ({ className, itemClass, iconClass, names }) => (
  <ul className={className}>
    {names.map((name) => {
      const icon = techIcons[name];
      return (
        <li
          key={name}
          className={`group ${itemClass}`}
          style={{ "--tone": icon.tone }}
        >
          <svg
            className={`flex-none fill-current transition-[color] group-hover:text-[color:var(--tone)] ${iconClass} ${icon.className || ""}`}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {icon.shape}
          </svg>
          {name}
        </li>
      );
    })}
  </ul>
);

export default TechList;
