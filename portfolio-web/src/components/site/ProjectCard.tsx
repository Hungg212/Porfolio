"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/data";
import { FaGithub } from "react-icons/fa";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/5 p-6 shadow-sm transition-shadow"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/10 to-transparent blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-foreground/10 bg-background/40 px-4 text-sm text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
              aria-label={`Open GitHub for ${project.title}`}
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-foreground/10 bg-background/40 px-4 text-sm text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground/95"
                aria-label={`Open demo for ${project.title}`}
              >
                <ExternalLink className="h-4 w-4" />
                Demo
              </a>
            ) : null}
          </div>
        </div>

        <p className="mt-3 text-pretty text-sm leading-6 text-foreground/70">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="rounded-full border border-foreground/10 bg-background/20 px-3 py-1 text-xs font-medium text-foreground/70 transition-colors group-hover:text-foreground/90"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

