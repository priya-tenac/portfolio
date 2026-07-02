"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Sparkle } from "lucide-react";
import { projects } from "@/data/content";
import SectionHeading from "./SectionHeading";
import GlowBlobs from "./GlowBlobs";

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <GlowBlobs variant="section" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've built"
          description="A couple of projects where I took an idea from a blank repo to something working end-to-end."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass gradient-border flex flex-col rounded-3xl p-7"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-xl font-bold">{project.title}</h3>
                <span className="font-mono text-[11px] text-white/40">
                  {project.period}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/60"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-xs text-white/60"
                  >
                    <Sparkle size={12} className="shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-grad-primary px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-105"
                  >
                    Live Demo <ExternalLink size={13} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:text-white"
                  >
                    <Github size={13} /> GitHub
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
