import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/site/ProjectCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Things I&apos;ve built"
        description="Selected projects that reflect my backend development experience, API thinking, and practical implementation."
      />

      <div className="space-y-6">
        {projects.map((project, idx) => (
          <Reveal key={project.title} delay={idx * 0.06}>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
              <ProjectCard project={project} />
              <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6">
                <h3 className="text-base font-semibold text-foreground">
                  Project highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {(project.highlights ?? []).map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl border border-foreground/10 bg-background/40 p-4 text-sm leading-7 text-foreground/70"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

