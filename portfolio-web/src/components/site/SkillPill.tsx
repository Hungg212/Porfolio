export function SkillPill({ skill }: { skill: string }) {
  return (
    <span className="inline-flex items-center justify-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-sm text-foreground/75 transition-colors hover:bg-foreground/10 hover:text-foreground/90">
      {skill}
    </span>
  );
}

