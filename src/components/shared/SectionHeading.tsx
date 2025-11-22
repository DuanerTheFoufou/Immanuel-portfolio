type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <header
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.5em] text-ink/45">{eyebrow}</p>
      )}
      <h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink/60">{description}</p>
      )}
    </header>
  );
}
