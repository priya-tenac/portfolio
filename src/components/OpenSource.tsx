"use client";

import { motion } from "framer-motion";
import { GitBranch, ExternalLink } from "lucide-react";
import { openSource } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function OpenSource() {
  return (
    <section id="open-source" className="section-pad relative">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow="Open Source" title="Contributing beyond the classroom" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="glass mt-12 rounded-3xl p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-primary">
                <GitBranch size={18} />
                <span className="font-mono text-xs uppercase tracking-widest">
                  {openSource.period}
                </span>
              </div>
              <h3 className="mt-2 font-heading text-2xl font-bold">
                {openSource.program}
              </h3>
              <p className="text-sm text-white/50">{openSource.org}</p>
            </div>
            <a
              href={openSource.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              Source Code <ExternalLink size={14} />
            </a>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {openSource.points.map((point, i) => (
              <li
                key={i}
                className="flex gap-2 rounded-xl bg-white/5 p-4 text-sm leading-relaxed text-white/70"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {openSource.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
