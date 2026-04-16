import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import {
  aboutLines,
  education,
  experience,
  interests,
  strengths,
  summaryPoints,
} from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
      <SectionHeading
        eyebrow="About"
        title="Backend-focused software developer"
        description={aboutLines[0]}
      />

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 sm:p-8">
            <p className="text-pretty text-base leading-7 text-foreground/70">
              {aboutLines[1]}
            </p>

            <div className="mt-6 space-y-3">
              {summaryPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-2xl border border-foreground/10 bg-background/40 p-4 text-sm leading-7 text-foreground/70"
                >
                  {point}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-foreground">
              Experience & strengths
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-foreground/70">
              <li className="rounded-2xl border border-foreground/10 bg-background/40 p-4">
                <span className="font-semibold text-foreground">
                  {experience.title}
                </span>{" "}
                at {experience.company} ({experience.period})
              </li>
              {strengths.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-foreground/10 bg-background/40 p-4"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-foreground">Education</h3>
            <div className="mt-4 rounded-2xl border border-foreground/10 bg-background/40 p-4 text-sm leading-7 text-foreground/70">
              <p className="font-semibold text-foreground">{education.school}</p>
              <p>{education.degree}</p>
              <p>{education.period}</p>
              <p>{education.ranking}</p>
              <p>{education.focus}</p>
              <p>{education.english}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-foreground">Interests</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {interests.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-foreground/10 bg-background/40 px-4 py-2 text-sm text-foreground/70"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

