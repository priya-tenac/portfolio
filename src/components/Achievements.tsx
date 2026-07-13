"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievementHighlights } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Achievements() {
  const achievement = achievementHighlights[0];

  return (
    <section id="achievements" className="section-pad relative">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow="Achievements" title="Milestones so far" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex justify-center"
        >
          <div className="glass gradient-border max-w-3xl rounded-[32px] border border-white/10 p-8 shadow-[0_35px_120px_-45px_rgba(255,255,255,0.35)]">
            <div className="flex items-center gap-4 text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-accent">
                <Award size={24} />
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-white/50">
                  Selected Achievement
                </p>
                <h3 className="mt-2 text-3xl font-semibold text-white">
                  {achievement}
                </h3>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/70">
              Shortlisted among the top candidates for Amazon ML Summer School 2026. This recognition reflects strong performance in machine learning and data science, and showcases my commitment to advancing AI expertise.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
