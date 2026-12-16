import { PORTFOLIO_DATA } from "@/data/portfolio";
import { CodeIcon, MapPinIcon, RocketIcon, SparklesIcon } from "@/components/Icons";
import { Reveal, SectionHeader } from "@/components/Motion";

export function AboutSection() {
  const { personal } = PORTFOLIO_DATA;

  const highlights = [
    {
      icon: <CodeIcon className="w-4 h-4 text-violet-300" />,
      label: "Focus",
      value: "Software Development",
    },
    {
      icon: <MapPinIcon className="w-4 h-4 text-violet-300" />,
      label: "Location",
      value: personal.location,
    },
    {
      icon: <RocketIcon className="w-4 h-4 text-violet-300" />,
      label: "Mindset",
      value: "Continuous Learner",
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="A Little About Me"
          subtitle="Passionate about turning curiosity into clean code and thoughtful digital experiences."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Creative Illustration / Visual Card */}
          <Reveal delay={0.1} direction="right" className="lg:col-span-5">
            <div className="relative rounded-3xl glass-card p-6 sm:p-8 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl"
              />

              {/* Stylized Tech & Creativity Illustration */}
              <div className="relative rounded-2xl border border-violet-300/15 bg-[#080d21] p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[11px] text-violet-300/80">
                    linda.profile.ts
                  </span>
                </div>

                <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300 overflow-x-auto">
                  <code>
                    <span className="text-violet-300">const</span>{" "}
                    <span className="text-white">developer</span> = {"{\n"}
                    {"  "}name:{" "}
                    <span className="text-emerald-300">
                      &quot;{personal.name}&quot;
                    </span>
                    ,{"\n"}
                    {"  "}degree:{" "}
                    <span className="text-emerald-300">
                      &quot;B.Tech CSE&quot;
                    </span>
                    ,{"\n"}
                    {"  "}college:{" "}
                    <span className="text-emerald-300">
                      &quot;Amal Jyothi&quot;
                    </span>
                    ,{"\n"}
                    {"  "}drivenBy: [
                    <span className="text-amber-200">&quot;Curiosity&quot;</span>,{" "}
                    <span className="text-amber-200">&quot;Innovation&quot;</span>
                    ],{"\n"}
                    {"  "}openTo:{" "}
                    <span className="text-emerald-300">
                      &quot;Learning &amp; Building&quot;
                    </span>
                    {"\n"}
                    {"}"};
                  </code>
                </pre>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-violet-200/80">
                  <span className="inline-flex items-center gap-1.5">
                    <SparklesIcon className="w-3.5 h-3.5 text-violet-300" />
                    Kerala, India
                  </span>
                  <span className="font-mono text-violet-300">CSE &apos;28</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bio Content */}
          <Reveal delay={0.18} direction="left" className="lg:col-span-7">
            <div className="space-y-5 text-base sm:text-lg text-slate-300/90 leading-relaxed">
              {personal.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl glass-card glass-card-hover p-4"
                >
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
