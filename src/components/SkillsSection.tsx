"use client";

import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA, type SkillCategory } from "@/data/portfolio";
import {
  CodeIcon,
  GlobeIcon,
  SparklesIcon,
  WrenchIcon,
} from "@/components/Icons";
import { Reveal, SectionHeader } from "@/components/Motion";

function CategoryIcon({ icon }: { icon: SkillCategory["icon"] }) {
  switch (icon) {
    case "code":
      return <CodeIcon className="w-5 h-5 text-violet-300" />;
    case "globe":
      return <GlobeIcon className="w-5 h-5 text-violet-300" />;
    case "wrench":
      return <WrenchIcon className="w-5 h-5 text-violet-300" />;
    case "sparkles":
      return <SparklesIcon className="w-5 h-5 text-violet-300" />;
  }
}

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFilled(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-slate-100">{name}</span>
        <span className="font-mono text-xs text-violet-300/90">{level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-indigo-400 shadow-[0_0_12px_rgba(167,139,250,0.45)] transition-all duration-1000 ease-out"
          style={{ width: filled ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical & Personal Skills"
          subtitle="A growing toolkit of programming languages, web technologies, developer tools, and collaborative strengths."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PORTFOLIO_DATA.skillCategories.map((category, idx) => (
            <Reveal key={category.id} delay={0.08 * (idx + 1)}>
              <div className="h-full rounded-3xl glass-card glass-card-hover p-6 sm:p-8 flex flex-col">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-300/25 bg-violet-500/15 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                    <CategoryIcon icon={category.icon} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300/80">
                      {category.description}
                    </p>
                  </div>
                </div>

                {category.id === "personal" ? (
                  <div className="flex flex-wrap gap-2.5 mt-auto pt-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-100 hover:border-violet-300/50 hover:bg-violet-500/15 transition-colors"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4 mt-auto">
                    {category.skills.map((skill) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                      />
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
