import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Code2, Terminal, Workflow, Target } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Cloud,
  Workflow,
  Code2,
  Terminal,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Building Reliable Cloud & Software Solutions"
          description="Grounded in Information Technology fundamentals, AWS cloud services, and practical full-stack project work."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative summary card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300">
              <Target className="h-3.5 w-3.5" />
              Career Objective
            </div>

            <p className="text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
              {RESUME_DATA.summary}
            </p>

            {/* Key metrics/facts from resume */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {RESUME_DATA.aboutHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/90 dark:bg-[#050816]/60"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 4 Focus Areas */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {RESUME_DATA.focusAreas.map((area, index) => {
              const Icon = ICON_MAP[area.icon] || Cloud;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-card glass-card-hover flex flex-col rounded-2xl p-5"
                >
                  <div className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-600 ring-1 ring-blue-500/20 dark:from-blue-500/20 dark:to-purple-500/20 dark:text-blue-300 dark:ring-blue-400/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {area.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
