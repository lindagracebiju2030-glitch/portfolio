import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { ExternalLinkIcon, GithubIcon } from "@/components/Icons";
import { Reveal, SectionHeader } from "@/components/Motion";

function ProjectPreview({ project }: { project: ProjectItem }) {
  const accentMap = {
    violet: "from-violet-500/30 via-purple-500/15 to-[#090e24]",
    indigo: "from-indigo-500/30 via-violet-500/15 to-[#090e24]",
    sky: "from-sky-400/25 via-indigo-500/15 to-[#090e24]",
  }[project.accent];

  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${accentMap} p-5 flex flex-col justify-between group-hover:border-violet-300/35 transition-colors`}
    >
      {/* Subtle UI Window Chrome */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
        <span className="rounded-full border border-violet-300/25 bg-[#060919]/60 px-2.5 py-0.5 text-[11px] font-medium text-violet-200 backdrop-blur-md">
          {project.tag}
        </span>
      </div>

      {/* Stylized Abstract Interface Preview */}
      <div className="space-y-2.5 transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="h-2.5 w-2/3 rounded-full bg-white/20" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-12 rounded-xl bg-white/[0.08] border border-white/10" />
          <div className="h-12 rounded-xl bg-violet-400/15 border border-violet-300/20" />
          <div className="h-12 rounded-xl bg-white/[0.06] border border-white/10" />
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Things I've Built"
          subtitle="Sample project placeholders showcasing clean design, practical engineering, and continuous exploration."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <Reveal key={project.id} delay={0.08 * (idx + 1)}>
              <article className="group h-full rounded-3xl glass-card glass-card-hover p-6 flex flex-col">
                <ProjectPreview project={project} />

                <div className="mt-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white group-hover:text-violet-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-300/85 leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-violet-300/20 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-4 h-4 text-violet-300" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-violet-200 hover:text-white transition-colors"
                    >
                      <ExternalLinkIcon className="w-4 h-4 text-violet-300" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
