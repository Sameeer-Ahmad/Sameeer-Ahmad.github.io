const TwoLines = ({ title, className = "", children }) => (
  <p className={`leading-[1.3] ${className}`}>
    <b className="block font-semibold">{title}</b>
    <span className="text-sm text-soft">{children}</span>
  </p>
);

export default TwoLines;
