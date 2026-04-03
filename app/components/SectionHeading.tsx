import { Badge } from "@/components/ui/badge";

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
    <div className={`flex flex-col ${alignment} ${className}`}>
      <Badge
        variant="secondary"
        className="bg-sky/15 text-blue border-sky/30 text-xs font-semibold uppercase tracking-widest"
      >
        {label}
      </Badge>
      <div
        className={`mt-2 h-[3px] w-10 rounded-full bg-sky ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      <h2
        className={`mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl ${headingClassName}`}
      >
        {heading}
      </h2>
    </div>
  );
}
