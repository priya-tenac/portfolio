"use client";

import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";
import { aboutParagraphs, aboutStats, profile } from "@/data/content";
import SectionHeading from "./SectionHeading";
import GlowBlobs from "./GlowBlobs";

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <GlowBlobs variant="section" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Curious engineer, structured thinker"
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            {aboutParagraphs.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-white/70 sm:text-lg">
                {p}
              </p>
            ))}

            <div className="glass mt-6 flex items-start gap-3 rounded-2xl p-4">
              <GraduationCap className="mt-0.5 shrink-0 text-primary" size={22} />
              <p className="text-sm text-white/70">
                Dual Degree in Computer Science, {profile.affiliation.replace("Dual Degree Student, ", "")}{" "}
                <span className="text-white/40">(2022 – 2027)</span>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {aboutStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -6 }}
                className="glass gradient-border flex flex-col items-center justify-center gap-1 rounded-2xl px-4 py-8 text-center"
              >
                <Sparkles size={16} className="mb-1 text-accent" />
                <span className="font-heading text-3xl font-bold text-gradient">
                  {stat.value}
                  {stat.suffix}
                </span>
                <span className="text-xs uppercase tracking-wide text-white/50">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
