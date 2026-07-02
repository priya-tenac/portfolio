"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievementHighlights, achievementStats } from "@/data/content";
import SectionHeading from "./SectionHeading";
import CountUp from "./CountUp";

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad relative">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow="Achievements" title="Milestones so far" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {achievementStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass gradient-border flex flex-col items-center justify-center rounded-3xl py-12 text-center"
            >
              <span className="font-heading text-5xl font-extrabold text-gradient sm:text-6xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-3 text-sm uppercase tracking-wide text-white/50">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          {achievementHighlights.map((h) => (
            <span
              key={h}
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/80"
            >
              <Award size={15} className="text-accent" />
              {h}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
