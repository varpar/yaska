type SectionHeadingProps = {
  label: string;
  heading: string;
  align?: "left" | "center";
  headingClassName?: string;
  /** @deprecated Use headingClassName instead */
  className?: string;
};

export default function SectionHeading({
  label,
  heading,
  align = "center",
  headingClassName = "",
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`}>
      <span className="text-xs font-semibold tracking-[0.2em] uppercase text-blue">
        {label}
      </span>
      <h2
        className={`font-heading text-3xl font-medium leading-tight text-navy md:text-4xl ${headingClassName}`}
      >
        {heading}
      </h2>
    </div>
  );
}
