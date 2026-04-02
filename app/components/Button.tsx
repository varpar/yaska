import Link from "next/link";

type ButtonVariant = "primary" | "secondary";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
};

type ButtonAsLink = ButtonBaseProps & {
  href: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

type ButtonAsButton = ButtonBaseProps & {
  href?: never;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">;

type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-blue text-white",
    "hover:bg-blue/90 hover:scale-[1.03]",
    "active:scale-[0.98]",
  ].join(" "),
  secondary: [
    "border-2 border-navy text-navy bg-transparent",
    "hover:bg-navy hover:text-white hover:scale-[1.03]",
    "active:scale-[0.98]",
  ].join(" "),
};

export default function Button({
  variant = "primary",
  children,
  href,
  className = "",
  ...rest
}: ButtonProps) {
  const base = [
    "inline-flex items-center justify-center",
    "rounded-full px-8 py-3",
    "font-semibold text-sm tracking-wide",
    "transition-all duration-200 ease-out",
    "cursor-pointer select-none",
    variantStyles[variant],
    className,
  ].join(" ");

  if (href) {
    const { ...linkRest } = rest as Omit<
      React.AnchorHTMLAttributes<HTMLAnchorElement>,
      "href" | "className"
    >;
    return (
      <Link href={href} className={base} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "className"
  >;
  return (
    <button className={base} {...buttonRest}>
      {children}
    </button>
  );
}
