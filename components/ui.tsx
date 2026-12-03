import Link from "next/link";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "brand" | "bright";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-ink/85",
  secondary: "border border-line bg-paper text-ink hover:bg-mist",
  brand: "bg-brand text-paper hover:bg-brand-deep",
  bright: "bg-brand-bright text-ink hover:bg-brand-bright/85",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-[15px]",
  lg: "h-12 px-7 text-base",
};

export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className = "",
) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  prefetch,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  prefetch?: boolean;
}) {
  return (
    <Link href={href} prefetch={prefetch} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`.trim()}>
      {children}
    </div>
  );
}

export function Section({
  id,
  tone = "paper",
  children,
  className = "",
}: {
  id?: string;
  tone?: "paper" | "mist";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`py-20 sm:py-28 ${tone === "mist" ? "bg-mist" : ""} ${className}`.trim()}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  title,
  body,
  align = "left",
}: {
  title: string;
  body?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto text-center" : ""}>
      <h2
        className={`font-display text-3xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl ${
          centered ? "mx-auto max-w-3xl" : "max-w-2xl"
        }`}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={`mt-4 text-lg text-muted text-pretty ${
            centered ? "mx-auto max-w-xl" : "max-w-xl"
          }`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}

/** Soft grey rounded panel (the MiniPay-style info card). */
export function Panel({
  children,
  className = "",
  tone = "mist",
}: {
  children: ReactNode;
  className?: string;
  tone?: "mist" | "paper" | "ink" | "brand";
}) {
  const tones = {
    mist: "bg-mist text-ink",
    paper: "bg-paper text-ink",
    ink: "bg-ink text-paper",
    brand: "bg-brand text-paper",
  };
  return (
    <div className={`rounded-3xl p-7 sm:p-9 ${tones[tone]} ${className}`.trim()}>
      {children}
    </div>
  );
}

/** Check-marked bullet list. */
export function CheckList({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={`space-y-4 ${className}`.trim()}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-paper">
            <Check className="size-3.5" aria-hidden="true" />
          </span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}
