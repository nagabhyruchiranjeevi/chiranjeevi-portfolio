import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/80 bg-white/60 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#050816]/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <a
            href="#home"
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            {RESUME_DATA.name}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              .
            </span>
          </a>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Aspiring Cloud Engineer · AWS · Python · Java · {RESUME_DATA.location}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-400"
        >
          <a href="#about" className="transition hover:text-blue-600 dark:hover:text-white">
            About
          </a>
          <a href="#skills" className="transition hover:text-blue-600 dark:hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-blue-600 dark:hover:text-white">
            Projects
          </a>
          <a href="#experience" className="transition hover:text-blue-600 dark:hover:text-white">
            Experience
          </a>
          <a href="#contact" className="transition hover:text-blue-600 dark:hover:text-white">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={RESUME_DATA.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-blue-400/40 dark:hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={RESUME_DATA.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-blue-400/40 dark:hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${RESUME_DATA.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-blue-400/40 dark:hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={RESUME_DATA.resumeFile}
            download={RESUME_DATA.resumeDownloadName}
            aria-label="Download Resume"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-blue-400/40 dark:hover:text-white"
          >
            <Download className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-slate-200/60 py-4 text-center text-xs text-slate-500 dark:border-slate-800/60 dark:text-slate-500">
        © {year} {RESUME_DATA.name}. Built with React, Tailwind CSS, and Framer Motion.
      </div>
    </footer>
  );
}
