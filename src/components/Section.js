const Section = ({ id, title, children }) => (
  <section id={id} className="pt-[84px] lg:pt-[120px]">
    <h2 className="px-2 text-[clamp(34px,4.6vw,68px)] lg:px-0">{title}</h2>
    {children}
  </section>
);

export default Section;
