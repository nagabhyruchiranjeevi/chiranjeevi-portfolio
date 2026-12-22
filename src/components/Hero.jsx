import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Cloud,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  ShieldCheck,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import TypingRole from './TypingRole';

const CLOUD_STACK_PREVIEW = [
  'EC2',
  'S3',
  'IAM',
  'VPC',
  'RDS',
  'Lambda',
  'CloudWatch',
  'CloudTrail',
  'Auto Scaling',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Status badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700 backdrop-blur-sm dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-blue-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to Entry-Level Cloud Engineer Roles
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400">
              {RESUME_DATA.name}
            </span>
          </h1>

          {/* Static recruiter headline + animated role typing */}
          <p className="mt-4 font-mono text-xs font-medium uppercase tracking-widest text-slate-500 sm:text-sm dark:text-slate-400">
            {RESUME_DATA.headline}
          </p>

          <div className="mt-3 text-xl font-medium text-slate-700 sm:text-2xl dark:text-slate-200">
            <TypingRole roles={RESUME_DATA.roles} />
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {RESUME_DATA.heroIntro}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition duration-200 hover:-translate-y-0.5 hover:shadow-blue-600/40"
            >
              <span>View My Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={RESUME_DATA.resumeFile}
              download={RESUME_DATA.resumeDownloadName}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-[#0a0f24]/80 dark:text-slate-100 dark:hover:border-blue-400/50 dark:hover:text-blue-300"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social links & location */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={RESUME_DATA.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/75 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-[#0a0f24]/70 dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={RESUME_DATA.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/75 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-[#0a0f24]/70 dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${RESUME_DATA.email}`}
              aria-label="Send email"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/75 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-[#0a0f24]/70 dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
            <span className="inline-flex items-center gap-1.5 pl-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-blue-500" />
              {RESUME_DATA.location}
            </span>
          </div>
        </motion.div>

        {/* Right column — Refined Cloud Profile Console */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-500/25 via-indigo-500/20 to-purple-500/25 opacity-75 blur-2xl dark:opacity-60"
            />
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7">
              {/* Terminal bar */}
              <div className="mb-5 flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-blue-500 dark:text-cyan-400" />
                  <span>cloud-profile.yaml</span>
                </div>
              </div>

              {/* Code snapshot (100% factual from resume) */}
              <div className="space-y-2.5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <p>
                  <span className="text-indigo-600 dark:text-purple-400">engineer</span>
                  <span className="text-slate-400">:</span>{' '}
                  <span className="text-slate-800 dark:text-slate-100">
                    &quot;{RESUME_DATA.name}&quot;
                  </span>
                </p>
                <p>
                  <span className="text-indigo-600 dark:text-purple-400">education</span>
                  <span className="text-slate-400">:</span>{' '}
                  <span className="text-emerald-700 dark:text-emerald-300">
                    &quot;B.Tech IT (2023–2027)&quot;
                  </span>
                </p>
                <p>
                  <span className="text-indigo-600 dark:text-purple-400">cgpa</span>
                  <span className="text-slate-400">:</span>{' '}
                  <span className="text-amber-700 dark:text-amber-300">8.3 / 10</span>
                </p>
                <p>
                  <span className="text-indigo-600 dark:text-purple-400">languages</span>
                  <span className="text-slate-400">:</span>{' '}
                  <span className="text-blue-700 dark:text-cyan-300">
                    [Java, Python, SQL]
                  </span>
                </p>
                <p>
                  <span className="text-indigo-600 dark:text-purple-400">certification</span>
                  <span className="text-slate-400">:</span>{' '}
                  <span className="text-slate-800 dark:text-slate-100">
                    &quot;AWS Cloud Practitioner&quot;
                  </span>
                </p>
                <p>
                  <span className="text-indigo-600 dark:text-purple-400">target_role</span>
                  <span className="text-slate-400">:</span>{' '}
                  <span className="text-emerald-700 dark:text-emerald-300">
                    &quot;Cloud Engineer&quot;
                  </span>
                </p>
              </div>

              {/* AWS Services chips */}
              <div className="mt-6 border-t border-slate-200/70 pt-5 dark:border-slate-800">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Cloud className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
                  <span>AWS Core Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CLOUD_STACK_PREVIEW.map((service) => (
                    <span
                      key={service}
                      className="rounded-lg border border-blue-500/20 bg-blue-500/8 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/12 dark:text-blue-200"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom badge */}
              <div className="mt-5 flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/8 px-3.5 py-2.5 text-xs dark:border-emerald-400/20 dark:bg-emerald-500/10">
                <span className="flex items-center gap-2 font-medium text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  AWS Cloud Practitioner
                </span>
                <span className="font-mono text-[11px] text-emerald-700/80 dark:text-emerald-300/80">
                  Verified Skillset
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-blue-600 lg:flex dark:text-slate-400 dark:hover:text-blue-300"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </a>
    </section>
  );
}
