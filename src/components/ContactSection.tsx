"use client";

import { useState, type FormEvent } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  CheckCircleIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  SendIcon,
} from "@/components/Icons";
import { Reveal, SectionHeader } from "@/components/Motion";

export function ContactSection() {
  const { personal } = PORTFOLIO_DATA;
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactLinks = [
    {
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: <MailIcon className="w-5 h-5 text-violet-300" />,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: personal.socials.linkedin,
      icon: <LinkedinIcon className="w-5 h-5 text-violet-300" />,
    },
    {
      label: "GitHub",
      value: "Explore repositories",
      href: personal.socials.github,
      icon: <GithubIcon className="w-5 h-5 text-violet-300" />,
    },
    {
      label: "Instagram",
      value: "Follow on Instagram",
      href: personal.socials.instagram,
      icon: <InstagramIcon className="w-5 h-5 text-violet-300" />,
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect!"
          subtitle="Have an idea, opportunity, or just want to connect? I'd love to hear from you!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact & Social Cards */}
          <Reveal delay={0.1} direction="right" className="lg:col-span-5">
            <div className="space-y-4">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Email" ? undefined : "_blank"}
                  rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                  className="flex items-center gap-4 rounded-2xl glass-card glass-card-hover p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-500/15">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-white truncate">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          {/* Right: Contact Form */}
          <Reveal delay={0.18} direction="left" className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl glass-card p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-[#080d21]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/25 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#080d21]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/25 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState({ ...formState, subject: e.target.value })
                  }
                  placeholder="Project collaboration, internship, or hello!"
                  className="w-full rounded-xl border border-white/15 bg-[#080d21]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/25 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border border-white/15 bg-[#080d21]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/25 transition-all resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.45)] hover:shadow-[0_0_38px_rgba(167,139,250,0.65)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
                >
                  <span>Send Message</span>
                  <SendIcon className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-2 text-sm text-emerald-300"
                  >
                    <CheckCircleIcon className="w-4 h-4" />
                    <span>Message received! Thank you for reaching out.</span>
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
