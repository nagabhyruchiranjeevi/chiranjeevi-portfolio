import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          description="Strong academic foundation in Information Technology, Mathematics, Physics, and Computer Science fundamentals."
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-blue-500/60 via-indigo-500/40 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {RESUME_DATA.education.map((edu, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`relative grid items-center md:grid-cols-2 ${
                    isEven ? '' : 'md:text-left'
                  }`}
                >
                  {/* Node marker */}
                  <div
                    className={`absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-2xl border shadow-lg md:left-1/2 md:-translate-x-1/2 ${
                      edu.current
                        ? 'border-blue-500/40 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-blue-600/30'
                        : 'border-slate-300 bg-white text-blue-600 shadow-slate-300/20 dark:border-slate-700 dark:bg-[#0a0f24] dark:text-blue-300 dark:shadow-black/40'
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </div>

                  {/* Card placed alternating on desktop */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isEven
                        ? 'md:col-start-1 md:pr-10'
                        : 'md:col-start-2 md:pl-10'
                    }`}
                  >
                    <div className="glass-card glass-card-hover rounded-3xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-700 dark:text-blue-300">
                          <Calendar className="h-3.5 w-3.5" />
                          {edu.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
                          <Award className="h-3.5 w-3.5" />
                          {edu.scoreLabel}: {edu.score}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
                        {edu.institution}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                        {edu.degree}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
