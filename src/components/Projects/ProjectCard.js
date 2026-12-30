import { pill, plainLink } from "../../styles";

const ProjectCard = ({ project }) => {
  const { name, colors } = project;

  return (
    <article
      className={`relative grid grid-rows-[auto_1fr_auto] gap-7.5 overflow-hidden rounded-[22px] px-5.5 pb-4 pt-9 lg:grid-cols-[5fr_7fr] lg:grid-rows-[1fr_auto] lg:gap-x-10 lg:gap-y-11 lg:rounded-card lg:px-14 lg:pb-7 lg:pt-16 ${colors.card}`}
    >
      <div className="self-center">
        <p className="text-[19px] font-bold font-wide">{name}</p>
        <h3 className="mt-3.5 text-[clamp(28px,3.1vw,46px)]">
          {project.title}
        </h3>
        <p className="mt-5 text-pretty lg:max-w-[470px]">{project.about}</p>
        <ul className="mt-5 flex flex-wrap gap-[7px] text-xs font-semibold leading-none">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full px-3 py-2 shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_28%,transparent)]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative self-center px-[5%]">
        <div className="relative after:-mx-[7%] after:block after:h-[clamp(8px,1.1vw,16px)] after:rounded-b-2xl after:rounded-t-sm after:bg-gradient-to-b after:from-[#e3e4e6] after:to-[#a4a6aa]">
          <img
            className={`aspect-[16/10] w-full rounded-t-[clamp(9px,1.25vw,18px)] border-[length:clamp(5px,0.76vw,11px)] border-b-[length:clamp(7px,1vw,14px)] object-cover object-top shadow-[0_30px_60px_rgba(10,20,20,0.18)] ${colors.frame}`}
            src={project.laptop}
            alt={`${name} on a laptop`}
            width="1440"
            height="900"
          />
        </div>
        <div
          className={`absolute -bottom-1.5 right-0 w-1/4 overflow-hidden rounded-[clamp(10px,1.7vw,25px)] border-[length:clamp(3px,0.5vw,7px)] bg-[linear-gradient(var(--top)_50%,var(--end)_50%)] pb-[1.3%] pt-[1.7%] shadow-[0_26px_50px_rgba(10,20,20,0.28)] lg:w-[21%] ${colors.frame}`}
          style={project.phoneEdges}
        >
          <img
            src={project.phone}
            alt={`${name} on a phone`}
            width="640"
            height="1313"
          />
        </div>
      </div>
      <div
        className={`relative col-span-full -mx-2 flex flex-wrap items-center justify-between gap-x-9 gap-y-3.5 rounded-[18px] sm:flex-nowrap px-4 py-4.5 text-sm font-medium leading-[1.35] lg:-mx-7 lg:pl-7 lg:pr-5.5 ${colors.strip}`}
      >
        <ul className="flex flex-col gap-x-9 gap-y-3 sm:gap-y-2 xl:flex-row">
          {project.facts.map((fact) => (
            <li key={fact} className="xl:max-w-[210px]">
              {fact}
            </li>
          ))}
        </ul>
        <div className="flex flex-none items-center gap-x-4 max-sm:w-full">
          <a
            className={`${plainLink} max-sm:-ml-1.5`}
            href={project.code}
            target="_blank"
            rel="noreferrer"
          >
            Code
          </a>
          <a
            className={`${pill} px-6.5 max-sm:flex-1 max-sm:text-center ${colors.button}`}
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            Open {name}
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
