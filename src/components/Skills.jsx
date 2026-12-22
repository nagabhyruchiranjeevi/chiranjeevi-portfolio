import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cloud,
  Code2,
  Container,
  Database,
  Globe,
  Sparkles,
  Users,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Cloud,
  Code2,
  Globe,
  Database,
  Container,
  Sparkles,
  Users,
};

const FILTER_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'programming', label: 'Programming' },
  { id: 'web', label: 'Web' },
  { id: 'devops', label: 'DevOps & DB' },
  { id: 'aiml', label: 'AI & ML' },
  { id: 'soft', label: 'Soft Skills' },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories = RESUME_DATA.skillCategories.filter((cat) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'devops') {
      return cat.id === 'devops' || cat.id === 'database';
    }
    return cat.id === activeFilter;
  });

  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools, Cloud Services & Capabilities"
          description="Organized across cloud infrastructure, programming languages, web development, databases, DevOps fundamentals, AI/ML, and collaboration skills."
        />

        {/* Filter pills */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? 'text-white'
                    : 'border border-slate-200 bg-white/75 text-slate-700 hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-800 dark:bg-[#0a0f24]/70 dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skillFilterActive"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-600/25"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Cards grid */}
        <motion.div
          layout
          className={`grid gap-5 ${
            visibleCategories.length === 1
              ? 'mx-auto max-w-2xl grid-cols-1'
              : visibleCategories.length === 2
              ? 'mx-auto max-w-4xl sm:grid-cols-2'
              : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = ICON_MAP[category.icon] || Cloud;
              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28 }}
                  className={`glass-card glass-card-hover flex flex-col rounded-2xl p-6 ${
                    (category.id === 'cloud' || category.id === 'soft') &&
                    activeFilter === 'all'
                      ? 'sm:col-span-2 lg:col-span-2'
                      : ''
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-lg shadow-blue-600/15`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {category.title}
                        </h3>
                        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {category.skills.length}{' '}
                          {category.skills.length === 1 ? 'skill' : 'skills'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-slate-200/90 bg-slate-100/80 px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400/40 dark:hover:bg-blue-500/15 dark:hover:text-blue-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
