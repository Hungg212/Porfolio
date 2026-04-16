import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { contact, profile } from "@/lib/data";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let&apos;s talk"
        description="If you are looking for a backend-focused developer, feel free to reach out."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 transition-colors hover:bg-foreground/10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background/40">
                <FaEnvelope className="h-5 w-5 text-foreground/80" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Email</h3>
                <p className="mt-1 text-sm text-foreground/70">
                  {contact.email}
                </p>
              </div>
            </div>

            <a
              href={`mailto:${contact.email}`}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
            >
              Send a message
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 transition-colors hover:bg-foreground/10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background/40">
                <FaGithub className="h-5 w-5 text-foreground/80" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  GitHub
                </h3>
                <p className="mt-1 text-sm text-foreground/70">
                  {contact.githubLabel}
                </p>
              </div>
            </div>

            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full border border-foreground/10 bg-background/40 px-5 py-3 text-sm font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
            >
              View GitHub profile
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 transition-colors hover:bg-foreground/10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background/40">
                <FaLinkedinIn className="h-5 w-5 text-foreground/80" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  LinkedIn
                </h3>
                <p className="mt-1 text-sm text-foreground/70">
                  {contact.linkedInLabel}
                </p>
              </div>
            </div>

            <a
              href={contact.linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full border border-foreground/10 bg-background/40 px-5 py-3 text-sm font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
            >
              Connect on LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="rounded-3xl border border-foreground/10 bg-foreground/5 p-6 transition-colors hover:bg-foreground/10">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background/40">
                  <FaPhoneAlt className="h-5 w-5 text-foreground/80" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Phone</h3>
                  <p className="mt-1 text-sm text-foreground/70">{contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background/40">
                  <FaMapMarkerAlt className="h-5 w-5 text-foreground/80" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Location</h3>
                  <p className="mt-1 text-sm text-foreground/70">
                    {profile.location}
                  </p>
                  <p className="text-sm text-foreground/60">{contact.address}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

