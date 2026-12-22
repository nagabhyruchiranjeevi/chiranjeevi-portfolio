import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Code2, Lightbulb } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  BadgeCheck,
  Code2,
  Lightbulb,
  Award,
};

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Credentials & Continuous Learning"
          description="Verified certifications listed on my resume across cloud computing, Java programming, and entrepreneurship."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {RESUME_DATA.certifications.map((cert, index) => {
            const Icon = ICON_MAP[cert.icon] || Award;
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card glass-card-hover group relative overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cert.accent}`}
                />

                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${cert.accent} text-white shadow-lg shadow-blue-600/20`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
                    {cert.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>

                <p className="mt-1 font-mono text-xs font-semibold text-blue-700 dark:text-blue-300">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {cert.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
