import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Globe,
  Layers,
  X,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import SectionHeader from './SectionHeader';
import WeatherArchitecture from './WeatherArchitecture';

function WebPortalPreview() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800/90 dark:bg-[#050816]/80">
      <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="rounded-md bg-slate-200/70 px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
          https://kitsuyva.in
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Sports', accent: 'from-blue-500/20 to-cyan-500/10 text-blue-700 dark:text-blue-300' },
          { label: 'Cultural', accent: 'from-purple-500/20 to-indigo-500/10 text-purple-700 dark:text-purple-300' },
          { label: 'Technical', accent: 'from-indigo-500/20 to-blue-500/10 text-indigo-700 dark:text-indigo-300' },
        ].map((track) => (
          <div
            key={track.label}
            className={`rounded-xl border border-slate-200/60 bg-gradient-to-br ${track.accent} px-3 py-3 text-center dark:border-slate-800/80`}
          >
            <p className="font-display text-xs font-bold">{track.label}</p>
            <p className="mt-0.5 font-mono text-[10px] opacity-75">Events</p>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-between rounded-xl border border-blue-500/20 bg-blue-500/8 px-3 py-2 text-[11px] font-medium text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-300">
        <span>Online Registration Portal</span>
        <span className="font-mono text-[10px]">REST API + Validation</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Practical Engineering Work"
          description="Real projects spanning responsive React web portals and automated AWS serverless cloud workflows."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {RESUME_DATA.projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Top gradient accent strip */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`} />

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                {/* Header badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-600 ring-1 ring-blue-500/20 dark:text-blue-300 dark:ring-blue-400/25">
                      {project.visualType === 'aws' ? (
                        <Cloud className="h-4 w-4" />
                      ) : (
                        <Globe className="h-4 w-4" />
                      )}
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                      {project.category}
                    </span>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    {project.type}
                  </span>
                </div>

                {/* Title & tagline */}
                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {project.tagline}
                </p>

                {/* Interactive visual preview */}
                <div className="mt-5">
                  {project.visualType === 'aws' ? (
                    <WeatherArchitecture />
                  ) : (
                    <WebPortalPreview />
                  )}
                </div>

                {/* Key Features compact list */}
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {project.features.slice(0, 4).map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Tech pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-blue-500/20 bg-blue-500/8 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/12 dark:text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-blue-400/50 dark:hover:text-blue-300"
                  >
                    <Layers className="h-4 w-4" />
                    <span>View Details</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-700/80 dark:bg-[#0a0f24]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono text-xs font-semibold text-blue-700 dark:border-blue-400/25 dark:text-blue-300">
                {selectedProject.type} · {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-4 pr-10 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                {selectedProject.visualType === 'aws' ? (
                  <WeatherArchitecture />
                ) : (
                  <WebPortalPreview />
                )}
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Implementation Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500 dark:text-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-blue-500/20 bg-blue-500/8 px-3 py-1 font-mono text-xs font-medium text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/12 dark:text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Close
                </button>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
