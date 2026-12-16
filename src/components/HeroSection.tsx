"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  ArrowRightIcon,
  CodeIcon,
  DownloadIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  SparklesIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Motion";

export function HeroSection() {
  const { personal } = PORTFOLIO_DATA;
  const [resumeToast, setResumeToast] = useState(false);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (personal.resumeUrl === "#contact") {
      e.preventDefault();
      setResumeToast(true);
      setTimeout(() => setResumeToast(false), 4000);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Animated Ambient Background Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-pulse-glow absolute -top-36 -left-32 h-[480px] w-[480px] rounded-full bg-violet-600/20 blur-[130px]" />
        <div className="animate-pulse-glow absolute top-1/3 -right-32 h-[440px] w-[440px] rounded-full bg-indigo-500/20 blur-[130px] [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]" />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(196, 181, 253, 0.35) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <Reveal delay={0.05}>
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-violet-400/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-violet-200 mb-6 backdrop-blur-md">
                <SparklesIcon className="w-3.5 h-3.5 text-violet-300" />
                <span>Amal Jyothi College of Engineering • Kerala</span>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.12]">
                Hello, I&apos;m{" "}
                <span className="text-gradient-lavender block sm:inline">
                  {personal.name}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 text-base sm:text-lg font-medium text-violet-200/95 tracking-wide">
                {personal.roleSubtitle}
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <p className="mt-5 text-base sm:text-lg text-slate-300/85 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {personal.heroIntro}
              </p>
            </Reveal>

            {/* CTA Buttons */}
            <Reveal delay={0.36}>
              <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="#about"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.45)] hover:shadow-[0_0_40px_rgba(167,139,250,0.65)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Discover My Journey</span>
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href={personal.resumeUrl}
                  download={personal.resumeUrl !== "#contact"}
                  onClick={handleResumeClick}
                  className="inline-flex items-center gap-2.5 rounded-full border border-violet-300/30 bg-white/[0.04] px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-100 backdrop-blur-md hover:bg-violet-400/15 hover:border-violet-300/60 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <DownloadIcon className="w-4 h-4 text-violet-300" />
                  <span>Download Resume</span>
                </a>
              </div>

              {resumeToast && (
                <p
                  role="status"
                  className="mt-3 text-xs sm:text-sm text-violet-200/90 bg-violet-500/15 border border-violet-300/25 rounded-xl px-4 py-2 inline-block"
                >
                  Resume placeholder: add your PDF to{" "}
                  <code className="font-mono text-white">public/resume.pdf</code>{" "}
                  and update <code className="font-mono text-white">resumeUrl</code>{" "}
                  in <code className="font-mono text-white">src/data/portfolio.ts</code>.
                </p>
              )}
            </Reveal>

            {/* Social Icons */}
            <Reveal delay={0.44}>
              <div className="mt-9 flex items-center justify-center lg:justify-start gap-4">
                <span className="text-xs uppercase tracking-widest text-slate-400">
                  Connect
                </span>
                <div className="h-px w-8 bg-violet-300/25" />
                <div className="flex items-center gap-3">
                  <a
                    href={personal.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-violet-300/50 hover:bg-violet-500/20 hover:-translate-y-0.5 transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={personal.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-violet-300/50 hover:bg-violet-500/20 hover:-translate-y-0.5 transition-all"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={personal.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram Profile"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-violet-300/50 hover:bg-violet-500/20 hover:-translate-y-0.5 transition-all"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Creative Profile Photo Placeholder */}
          <div className="lg:col-span-5 flex justify-center">
            <Reveal delay={0.22} direction="left">
              <div className="relative flex items-center justify-center">
                {/* Outer Glowing Ring */}
                <div
                  aria-hidden="true"
                  className="animate-pulse-glow absolute -inset-4 rounded-full bg-gradient-to-tr from-violet-500/35 via-indigo-400/20 to-purple-300/30 blur-2xl"
                />

                {/* Main Creative Glass Frame */}
                <div className="relative h-72 w-72 sm:h-84 sm:w-84 rounded-[2.5rem] p-1.5 bg-gradient-to-br from-violet-300/50 via-indigo-400/25 to-white/10 shadow-[0_20px_60px_rgba(6,9,25,0.9)]">
                  <div className="relative h-full w-full overflow-hidden rounded-[2.15rem] bg-[#0b1126] flex flex-col items-center justify-center text-center p-6 border border-white/10">
                    {/* Replace this placeholder block with <Image src="/images/linda.jpg" alt="Linda Grace Biju" fill className="object-cover" /> */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(167,139,250,0.22),transparent_60%)]" />
                    <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-violet-300/35 bg-gradient-to-br from-violet-500/25 to-indigo-600/25 shadow-[0_0_30px_rgba(167,139,250,0.3)] mb-4">
                      <span className="text-3xl font-bold tracking-wider text-gradient-lavender">
                        {personal.initials}
                      </span>
                    </div>
                    <p className="relative z-10 text-sm font-semibold text-white">
                      {personal.name}
                    </p>
                    <p className="relative z-10 mt-1 text-xs text-violet-200/75">
                      Profile Photo Placeholder
                    </p>
                  </div>
                </div>

                {/* Floating Tech Chip 1 */}
                <div className="animate-float-slow hidden sm:flex items-center gap-2 absolute -top-4 -right-6 rounded-2xl glass-card px-3.5 py-2 text-xs font-medium text-violet-100">
                  <CodeIcon className="w-4 h-4 text-violet-300" />
                  <span>B.Tech CSE</span>
                </div>

                {/* Floating Tech Chip 2 */}
                <div className="animate-float-slow [animation-delay:1.8s] hidden sm:flex items-center gap-2 absolute -bottom-3 -left-6 rounded-2xl glass-card px-3.5 py-2 text-xs font-medium text-violet-100">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                  <span>Building &amp; Learning</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
