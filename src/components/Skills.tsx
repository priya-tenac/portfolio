"use client";

import { motion } from "framer-motion";
import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Wrench,
  BrainCircuit,
} from "lucide-react";
import { skillGroups } from "@/data/content";
import SectionHeading from "./SectionHeading";

const icons: Record<string, React.ElementType> = {
  Languages: Code2,
  Frontend: LayoutTemplate,
  Backend: Server,
  Databases: Database,
  Tools: Wrench,
  Concepts: BrainCircuit,
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="The stack behind the work"
          description="Tools and concepts I reach for daily, grouped by where they fit."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.category] ?? Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6, borderColor: "rgba(99,102,241,0.4)" }}
                className="glass rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-primary">
                    <Icon size={18} className="text-white" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70 transition-colors hover:border-accent/50 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
