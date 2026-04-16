type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10">
      {eyebrow ? (
        <p className="mb-2 text-xs font-semibold tracking-widest text-foreground/60">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-pretty text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-foreground/70">
          {description}
        </p>
      ) : null}
    </div>
  );
}

