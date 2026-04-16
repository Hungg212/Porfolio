import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/site/ProjectCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SkillPill } from "@/components/site/SkillPill";
import {
  aboutLines,
  contact,
  education,
  experience,
  heroStats,
  profile,
  projects,
  skills,
  strengths,
  summaryPoints,
} from "@/lib/data";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";

export default function Home() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-[-320px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/10 to-transparent blur-3xl" />
        <div className="absolute bottom-[-240px] left-[-120px] h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-indigo-500/10 via-sky-500/10 to-transparent blur-3xl" />

        <div className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <Reveal delay={0.05}>
                <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/40 px-4 py-2 text-sm text-foreground/70">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Available for backend opportunities
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <h1 className="text-pretty text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Hi, I&apos;m <span className="text-indigo-500">{profile.name}</span>
                </h1>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="max-w-xl text-pretty text-lg leading-8 text-foreground/70">
                  {profile.role}
                  <span className="text-foreground/50"> with a strong backend focus</span>
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <p className="max-w-xl text-pretty text-base leading-7 text-foreground/70">
                  {aboutLines[0]}
                </p>
              </Reveal>

              <Reveal delay={0.28}>
                <p className="max-w-xl text-pretty text-sm leading-7 text-foreground/65">
                  {aboutLines[1]}
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/projects"
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    View Projects
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-foreground/10 bg-background/40 px-6 text-sm font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
                  >
                    Contact Me
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.38}>
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-foreground/10 bg-foreground/5 px-3 py-3"
                    >
                      <p className="text-sm font-semibold text-foreground">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs text-foreground/60">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.42} className="lg:justify-self-end">
              <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/5 p-6">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/10 to-transparent blur-2xl" />

                <div className="relative">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-foreground/10 bg-background/60 shadow-sm">
                      <Image
                        src="/profile-avatar.png"
                        alt={`${profile.name} portrait`}
                        fill
                        priority
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {profile.name}
                      </p>
                      <p className="text-sm text-foreground/65">
                        {profile.shortRole}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-pretty text-sm leading-6 text-foreground/70">
                    Building practical APIs, backend logic, and maintainable web
                    systems while learning toward Microservices, Cloud-native, and
                    DevOps.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {skills.slice(0, 6).map((s) => (
                      <SkillPill key={s} skill={s} />
                    ))}
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <a
                      href={`mailto:${contact.email}`}
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/10 bg-background/40 text-sm font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
                    >
                      <FaEnvelope className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                      Email
                    </a>
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/10 bg-background/40 text-sm font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
                    >
                      <FaGithub className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                      GitHub
                    </a>
                  </div>

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <a
                      href={contact.linkedInUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/10 bg-background/40 text-sm font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
                    >
                      <FaLinkedinIn className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                      LinkedIn
                    </a>
                    <a
                      href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/10 bg-background/40 text-sm font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
                    >
                      <FaPhoneAlt className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                      Call
                    </a>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-foreground/50">
                    To change this image later, replace `public/profile-avatar.png`.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
        <SectionHeading
          eyebrow="About"
          title="Backend-focused and eager to grow"
          description="A concise snapshot of my strengths, mindset, and development direction."
        />

        <div className="grid gap-8 lg:grid-cols-3 lg:items-start">
          <Reveal>
            <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Professional summary
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-foreground/70">
                {summaryPoints.map((point) => (
                  <li key={point} className="rounded-2xl border border-foreground/10 bg-background/40 p-4">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Key strengths
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-foreground/70">
                {strengths.map((item) => (
                  <li key={item} className="rounded-2xl border border-foreground/10 bg-background/40 p-4">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Education
              </h3>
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
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected works"
          description="Projects chosen to highlight backend development, API thinking, and practical implementation."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <div key={p.title}>
              <Reveal delay={idx * 0.06}>
                <ProjectCard project={p} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
        <SectionHeading
          eyebrow="Experience"
          title={`${experience.title} at ${experience.company}`}
          description={experience.period}
        />

        <Reveal>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 sm:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              {experience.bullets.map((item) => (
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
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
        <SectionHeading
          eyebrow="Skills"
          title="Tech stack"
          description="Technologies and tools I currently use most often."
        />

        <Reveal>
          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <SkillPill key={s} skill={s} />
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20">
        <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
            <div>
              <Reveal>
                <h2 className="text-pretty text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Let&apos;s build something together
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-3 text-pretty text-sm leading-7 text-foreground/70">
                  I&apos;m looking for opportunities to contribute to backend systems,
                  APIs, and real-world web products while continuing to grow in
                  Microservices, Cloud-native, and DevOps.
                </p>
              </Reveal>
            </div>

            <div className="flex flex-col gap-3 sm:items-end">
              <Reveal delay={0.12}>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                >
                  <FaEnvelope className="h-4 w-4" />
                  Email me
                </a>
              </Reveal>
              <Reveal delay={0.18}>
                <a
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-foreground/10 bg-background/40 px-6 text-sm font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
                >
                  More contact info
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
