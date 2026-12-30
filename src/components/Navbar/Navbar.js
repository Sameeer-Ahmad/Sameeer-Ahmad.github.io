import ResumeLink from "../ResumeLink";

const link =
  "rounded-full px-[min(13px,12.5vw-32px)] text-xs font-medium leading-[44px] transition-colors hover:bg-ground lg:px-4 lg:text-sm lg:leading-[46px]";

const Navbar = () => (
  <nav
    className="fixed left-1/2 top-3 z-20 flex -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-1.5 py-1 shadow-[0_1px_2px_rgba(0,0,0,0.14),0_14px_34px_rgba(0,0,0,0.09)] lg:top-5 lg:gap-1.5 lg:px-3.5 lg:py-1.5"
    aria-label="Main"
  >
    <a className={link} href="#experience">
      Experience
    </a>
    <a className={link} href="#projects">
      Projects
    </a>
    <a className={`${link} max-lg:hidden`} href="#skills">
      Skills
    </a>
    <a className={link} href="#contact">
      Contact
    </a>
    <ResumeLink className={link} />
  </nav>
);

export default Navbar;
