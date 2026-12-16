import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GraduationCapIcon, MapPinIcon } from "@/components/Icons";
import { Reveal, SectionHeader } from "@/components/Motion";

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Academic Journey"
          title="Education"
          subtitle="Building a strong theoretical and practical foundation in Computer Science and Engineering."
        />

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Glowing vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-violet-400 via-indigo-400/50 to-transparent"
          />

          <div className="space-y-8">
            {PORTFOLIO_DATA.education.map((edu, index) => {
              const isCurrent = edu.status.toLowerCase().includes("pursuing");
              return (
                <Reveal key={edu.id} delay={0.1 * (index + 1)}>
                  <div className="relative pl-6 sm:pl-8">
                    {/* Timeline Node */}
                    <div
                      className={`absolute -left-[22px] sm:-left-[26px] top-6 flex h-10 w-10 items-center justify-center rounded-full border ${
                        isCurrent
                          ? "border-violet-300/60 bg-violet-500/30 text-white shadow-[0_0_24px_rgba(167,139,250,0.55)]"
                          : "border-white/15 bg-[#0b1126] text-violet-300"
                      }`}
                    >
                      <GraduationCapIcon className="w-5 h-5" />
                    </div>

                    {/* Timeline Card */}
                    <div className="rounded-3xl glass-card glass-card-hover p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide ${
                            isCurrent
                              ? "bg-violet-500/20 text-violet-200 border border-violet-300/30"
                              : "bg-white/[0.05] text-slate-300 border border-white/10"
                          }`}
                        >
                          {isCurrent && (
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          )}
                          {edu.status}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400">
                          <MapPinIcon className="w-3.5 h-3.5 text-violet-300" />
                          {edu.location}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-violet-200">
                        {edu.department}
                      </p>
                      <p className="mt-1 text-sm text-slate-300/90">
                        {edu.institution}
                      </p>

                      {edu.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300/85">
                          {edu.highlights.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
