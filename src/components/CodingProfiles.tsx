"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Code, FileCode2, ArrowUpRight } from "lucide-react";
import { codingProfiles } from "@/data/content";
import SectionHeading from "./SectionHeading";

const icons: Record<string, React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code,
  GeeksforGeeks: FileCode2,
};

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section-pad relative">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow="Coding Profiles" title="Find me around the web" />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {codingProfiles.map((p, i) => {
            const Icon = icons[p.name] ?? Code;
            return (
              <motion.a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass group flex flex-col items-start gap-3 rounded-2xl p-6"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-grad-primary">
                    <Icon size={20} className="text-white" />
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </div>
                <div>
                  <p className="font-heading font-semibold">{p.name}</p>
                  <p className="text-xs text-white/40">{p.handle}</p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
