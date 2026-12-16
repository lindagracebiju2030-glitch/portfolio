import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/Icons";

export function Footer() {
  const { personal, navLinks } = PORTFOLIO_DATA;

  return (
    <footer className="relative border-t border-violet-300/10 bg-[#050714] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-sm sm:text-base font-medium text-slate-200">
            Designed &amp; Developed with ❤️ by{" "}
            <span className="text-gradient-lavender font-semibold">
              {personal.name}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © 2026 {personal.name}. All rights reserved.
          </p>
        </div>

        {/* Navigation Shortcuts */}
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-violet-200 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-violet-300/40 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-violet-300/40 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={personal.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-violet-300/40 transition-colors"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
