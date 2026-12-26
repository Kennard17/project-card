"use client";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
  align?: "center" | "left";
};

export function SlideHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "center",
}: Props) {
  const dark = tone === "dark";

  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <p
          className={`text-[10px] font-bold tracking-[0.22em] uppercase ${
            dark ? "text-petal/90" : "text-rose"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h1
        className={`mt-1.5 font-serif text-[clamp(1.85rem,7.5vw,2.4rem)] leading-[1.12] font-semibold ${
          dark ? "text-cream" : "text-burgundy"
        }`}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className={`mt-2 text-[13px] leading-relaxed ${
            dark ? "text-blush/85" : "text-ink/60"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
