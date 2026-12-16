import { PORTFOLIO_DATA, type InterestItem } from "@/data/portfolio";
import {
  BookOpenIcon,
  CodeIcon,
  CpuIcon,
  LightbulbIcon,
  RocketIcon,
  TrendingUpIcon,
} from "@/components/Icons";
import { Reveal, SectionHeader } from "@/components/Motion";

function InterestIcon({ icon }: { icon: InterestItem["icon"] }) {
  const cls = "w-5 h-5 text-violet-300";
  switch (icon) {
    case "cpu":
      return <CpuIcon className={cls} />;
    case "code":
      return <CodeIcon className={cls} />;
    case "lightbulb":
      return <LightbulbIcon className={cls} />;
    case "book":
      return <BookOpenIcon className={cls} />;
    case "rocket":
      return <RocketIcon className={cls} />;
    case "trending":
      return <TrendingUpIcon className={cls} />;
  }
}

export function InterestsSection() {
  return (
    <section id="interests" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Curiosity & Passions"
          title="Beyond the Code"
          subtitle="What inspires my learning and drives me to keep creating."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.interests.map((interest, idx) => (
            <Reveal key={interest.id} delay={0.06 * (idx + 1)}>
              <div className="group h-full rounded-3xl glass-card glass-card-hover p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/25 bg-violet-500/15 group-hover:scale-110 transition-transform duration-300">
                  <InterestIcon icon={interest.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">
                  {interest.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300/85 leading-relaxed">
                  {interest.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
