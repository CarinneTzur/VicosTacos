export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  tone = "cream",
  titleFont = "display",
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  tone?: "cream" | "dark";
  titleFont?: "display" | "accent";
}) {
  const titleClass =
    tone === "dark" ? "text-cream text-shadow-dark" : "text-ink text-shadow-cream";
  const copyClass = tone === "dark" ? "text-cream/95" : "text-ink/78";
  const titleFontClass =
    titleFont === "accent"
      ? "font-accent text-5xl uppercase leading-tight"
      : "font-display text-4xl font-black uppercase leading-none sm:text-5xl";

  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p className="font-accent mb-3 text-lg uppercase text-teal">{eyebrow}</p>
      ) : null}
      <h2 className={`hand-underline ${titleFontClass} ${titleClass}`}>
        {title}
      </h2>
      {copy ? <p className={`mt-5 text-lg leading-8 ${copyClass}`}>{copy}</p> : null}
    </div>
  );
}
