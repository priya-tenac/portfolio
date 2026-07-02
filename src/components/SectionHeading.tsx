"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-white/60">{description}</p>
      )}
    </motion.div>
  );
}
