import { bannerColors, newHeroTab } from "../../../data/builderDemo";
import Icon from "../Icon";
import { storeButton, storeIcon } from "./storeStyles";

const closedTab = "slim:gap-0 slim:px-[9px] slim:py-[7px] slim:text-[0px]";

const Hero = ({ draft, device, openTabId, onOpenTab }) => {
  const { heroTabs } = draft;
  const openTab = heroTabs.find((tab) => tab.id === openTabId) || heroTabs[0];
  const color = bannerColors.find(
    ({ name }) => name === openTab.banners[device],
  );
  const Pill = onOpenTab ? "button" : "span";

  return (
    <div
      className="relative flex min-h-[22em] flex-col items-start overflow-hidden rounded-[calc(var(--round)*1.3)] px-[1.8em] pb-[2em] pt-[1.1em] slim:min-h-[21em] slim:px-[1.3em] slim:pb-[1.5em] slim:pt-[0.9em]"
      style={{ background: color.back, color: color.ink }}
    >
      <div className="relative z-[3] mb-auto ml-[-0.7em] flex max-w-full gap-[0.4em]">
        {heroTabs.map((tab) => (
          <Pill
            key={tab.id}
            className={`flex items-center gap-[0.5em] whitespace-nowrap rounded-full py-[0.55em] pl-[0.8em] pr-[1em] font-semibold ${tab === openTab ? "bg-white/75" : closedTab}`}
            {...(onOpenTab && {
              type: "button",
              "aria-label": `Show ${tab.name || newHeroTab.name}`,
              "aria-pressed": tab === openTab,
              onClick: () => onOpenTab(tab.id),
            })}
          >
            <Icon
              name={tab.icon}
              className={`${storeIcon} ${tab === openTab ? "" : "slim:size-5"}`}
            />
            {tab.name || newHeroTab.name}
          </Pill>
        ))}
      </div>
      <b className="relative z-[1] mb-[0.7em] mt-[1.2em] max-w-[11em] text-balance text-[2.6em] font-bold leading-[1.05] tracking-[-0.035em] slim:mt-[4em] slim:text-[2em]">
        {openTab.text || newHeroTab.text}
      </b>
      <span className={`${storeButton} relative z-[1]`}>Shop now</span>
      <i className="absolute right-[8%] top-1/2 grid size-[17em] -translate-y-1/2 place-items-center rounded-full bg-white/50 slim:right-[-1em] slim:top-[40%] slim:size-[10em]">
        <Icon
          name={openTab.icon}
          className="size-[9em] stroke-[1.1] slim:size-[5.5em]"
        />
      </i>
    </div>
  );
};

export default Hero;
