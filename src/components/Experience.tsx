"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/content";
import SectionHeading from "./SectionHeading";
import GlowBlobs from "./GlowBlobs";

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <GlowBlobs variant="section" />
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div className="relative mt-14 border-l border-white/10 pl-8">
          {experience.map((item, i) => (
            <motion.div
              key={item.org}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-grad-primary shadow-glow">
                <Briefcase size={14} className="text-white" />
              </span>

              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-xl font-semibold">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs text-accent">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-white/50">
                  {item.org}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex gap-2 text-sm leading-relaxed text-white/70"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
