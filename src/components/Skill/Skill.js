import Section from "../Section";
import TechList from "./TechList";

const groups = [
  {
    title: "Frontend",
    box: "min-[1181px]:col-span-5",
    list: "sm:grid-cols-3",
    names: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend and databases",
    box: "min-[1181px]:col-span-7",
    list: "sm:grid-cols-4",
    names: [
      "Node.js",
      "Express",
      "REST APIs",
      "Socket.IO",
      "MongoDB",
      "MySQL",
      "Firebase",
      "Prisma",
    ],
  },
  {
    title: "AI, tools and testing",
    box: "",
    list: "sm:grid-cols-4 min-[1181px]:grid-cols-8",
    names: [
      "Gemini API",
      "Vercel",
      "Git",
      "Docker",
      "Grafana",
      "Postman",
      "Jest",
      "React Testing Library",
    ],
  },
];

const Skill = () => (
  <Section id="skills" title="Skills">
    <div className="mt-7 grid grid-cols-12 gap-3.5 lg:mt-12 lg:gap-4.5">
      {groups.map(({ title, box, list, names }) => (
        <div
          key={title}
          className={`col-span-full rounded-[22px] bg-white px-5.5 py-6.5 lg:rounded-card lg:p-8 ${box}`}
        >
          <h3 className="text-[25px] leading-[1.15] tracking-[-0.02em]">
            {title}
          </h3>
          <TechList
            className={`mt-5 grid grid-cols-2 gap-2 sm:mt-6.5 sm:gap-3 ${list}`}
            itemClass="flex min-h-[58px] items-center gap-[11px] rounded-2xl bg-ground px-3 py-[9px] text-sm font-semibold leading-[1.2] transition-[background-color,box-shadow] hover:bg-white hover:shadow-[inset_0_0_0_1.5px_#dcdcda] sm:min-h-32 sm:flex-col sm:items-stretch sm:justify-between sm:gap-4.5 sm:p-4.5 sm:text-md"
            iconClass="size-6 sm:size-8.5"
            names={names}
          />
        </div>
      ))}
    </div>
  </Section>
);

export default Skill;
