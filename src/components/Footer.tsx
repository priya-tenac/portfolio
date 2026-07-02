import { Github, Linkedin, Code, FileCode2, Mail } from "lucide-react";
import { profile } from "@/data/content";

const socials = [
  { icon: Github, href: profile.socials.github, label: "GitHub" },
  { icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
  { icon: Code, href: profile.socials.leetcode, label: "LeetCode" },
  { icon: FileCode2, href: profile.socials.gfg, label: "GeeksforGeeks" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-heading text-sm font-semibold text-white/80">
            © 2026 {profile.name}
          </p>
          <p className="mt-1 text-xs text-white/40">
            Built with Next.js + Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="glass flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:text-accent"
            >
              <s.icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
