interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-medium text-forest">
        {title}
      </h2>
      {description && (
        <p className="text-ink-soft text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
