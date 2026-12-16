import { PORTFOLIO_DATA } from "@/data/portfolio";
import { AwardIcon } from "@/components/Icons";
import { Reveal, SectionHeader } from "@/components/Motion";

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Milestones"
          title="Achievements & Certifications"
          subtitle="Workshops, hackathons, online courses, and academic milestones along my learning journey."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.achievements.map((item, idx) => (
            <Reveal key={item.id} delay={0.06 * (idx + 1)}>
              <div className="h-full rounded-3xl glass-card glass-card-hover p-6 flex flex-col">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-500/15 text-violet-300">
                    <AwardIcon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-violet-200/85 bg-white/[0.05] border border-white/10 rounded-full px-3 py-1">
                    {item.date}
                  </span>
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                  {item.category}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {item.issuer}
                </p>
                <p className="mt-3 text-sm text-slate-300/85 leading-relaxed flex-1">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
