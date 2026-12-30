import portrait from "../../assets/images/sameer-portrait.webp";
import { pill } from "../../styles";
import Numbers from "../Numbers";
import ResumeLink from "../ResumeLink";

const results = [
  { number: "50,000+", label: "daily active users" },
  { number: "60+", label: "features shipped" },
  { number: "30%", label: "fewer recurring UI defects" },
  { number: "40%", label: "faster issue resolution" },
];

const photoOutline =
  "polygon(3% 100%, 4% 81%, 12% 63%, 34% 53%, 39% 46%, 39% 43%, 36% 39%, 38% 27%, 39% 13%, 43% 7%, 55% 2%, 58% 2%, 67% 6%, 72% 10%, 75% 15%, 73% 43%, 66% 56%, 72% 63%, 82% 69%, 90% 77%, 94% 100%)";

const Banner = () => (
  <>
    <header className="relative overflow-hidden bg-white px-5.5 pt-28 text-center lg:flex lg:h-[calc(100svh-118px)] lg:max-h-[860px] lg:min-h-[620px] lg:flex-col lg:justify-center lg:px-side lg:pt-0 lg:text-start xl:min-h-[540px]">
      <div className="pointer-events-none relative z-[1] animate-fade-in lg:pt-[60px]">
        <h1 className="pointer-events-auto text-[min(11vw,60px)] leading-[1.04] lg:w-fit lg:text-[min(3.75vw,7.4svh,58px)]">
          <span className="mb-2 block text-xl font-semibold leading-[1.2] tracking-[-0.015em] [font-stretch:110%] lg:mb-3.5 lg:text-[22px]">
            Sameer Ahmad
          </span>{" "}
          Full stack <br className="lg:hidden" />
          developer
        </h1>
        <p className="pointer-events-auto mx-auto mt-3.5 w-fit max-w-[31em] text-pretty text-base leading-[1.65] text-soft lg:mx-0 lg:max-w-[min(590px,43vw)] lg:text-md xl:text-[min(19px,2.6svh)] [&_b]:font-semibold [&_b]:text-ink">
          I'm a <b>Software Development Engineer at Zopping</b>, building
          scalable, responsive web applications for online stores. I develop{" "}
          <b>
            <span className="whitespace-nowrap">e-commerce</span> features end
            to end
          </b>
          , from reusable UI components to API integration, with a focus on
          performance and code quality. I also build{" "}
          <b>
            full stack and <span className="whitespace-nowrap">AI-powered</span>{" "}
            applications
          </b>
          , from database to deployment.
        </p>
        <div className="mt-5.5 flex flex-wrap items-center justify-center gap-2.5 lg:mt-[min(26px,2.6svh)] lg:justify-start lg:gap-x-4 lg:gap-y-2">
          <a
            className={`${pill} pointer-events-auto bg-ink px-[min(26px,6vw)] text-white`}
            href="#experience"
          >
            See my work
          </a>
          <ResumeLink
            className={`${pill} pointer-events-auto bg-[#ececea] px-[min(26px,6vw)]`}
          />
        </div>
      </div>
      <img
        className="relative mx-auto mt-5 w-[min(100%,460px)] max-w-none animate-fade-in transition-[filter] duration-500 [filter:grayscale(1)_contrast(1.06)] hover:[filter:none] lg:absolute lg:bottom-0 lg:right-[max(2vw,calc(50vw-730px))] lg:mt-0 lg:h-[min(74svh,43vw,690px)] lg:w-auto"
        style={{ clipPath: photoOutline }}
        src={portrait}
        alt="Sameer Ahmad"
        width="797"
        height="762"
      />
    </header>
    <Numbers items={results} className="lg:px-side lg:py-0" />
  </>
);

export default Banner;
