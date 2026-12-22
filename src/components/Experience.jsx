import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Sprout, Laptop } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Internship Experience"
          title="Hands-On Industry & Project Experience"
          description="Building frontend web platforms and machine learning recommendation applications through structured internship programs."
        />

        <div className="relative">
          {/* Timeline vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-blue-500/60 via-indigo-500/50 to-purple-500/20 md:left-7"
          />

          <div className="space-y-8">
            {RESUME_DATA.internships.map((item, index) => {
              const Icon = item.id === 'opticrop' ? Sprout : Laptop;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className="relative pl-14 md:pl-20"
                >
                  {/* Timeline node */}
                  <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-2xl border border-blue-500/30 bg-white text-blue-600 shadow-lg shadow-blue-500/15 md:left-2 md:h-11 md:w-11 dark:border-blue-400/30 dark:bg-[#0a0f24] dark:text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-700 dark:border-indigo-400/25 dark:text-indigo-300">
                          <Briefcase className="h-3 w-3" />
                          {item.badge}
                        </span>
                        <h3 className="mt-3 font-display text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                          {item.organization}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-300">
                          {item.role}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-blue-500 dark:text-cyan-400" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.parameters && item.parameters.length > 0 && (
                      <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/90 dark:bg-[#050816]/60">
                        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                          Input Parameters Analyzed
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.parameters.map((param) => (
                            <span
                              key={param}
                              className="rounded-lg border border-emerald-500/20 bg-emerald-500/8 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/20 dark:text-emerald-300"
                            >
                              {param}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-blue-500/20 bg-blue-500/8 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/12 dark:text-blue-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
