import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SkillPill } from "@/components/site/SkillPill";
import { skillGroups, strengths } from "@/lib/data";

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Skills"
        title="Technology & tools"
        description="Core technologies, backend foundations, and tools I use in practice."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.title} delay={idx * 0.06}>
            <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6">
              <h3 className="text-lg font-semibold text-foreground">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <SkillPill key={s} skill={s} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.18}>
        <div className="mt-8 rounded-3xl border border-foreground/10 bg-foreground/5 p-6">
          <h3 className="text-lg font-semibold text-foreground">
            Technical highlights
          </h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {strengths.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-foreground/10 bg-background/40 p-4 text-sm leading-7 text-foreground/70"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

