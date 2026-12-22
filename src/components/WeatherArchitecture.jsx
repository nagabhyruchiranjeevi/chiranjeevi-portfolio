import React from 'react';
import {
  Clock,
  Cpu,
  CloudRain,
  Mail,
  Activity,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';

const NODES = [
  {
    title: 'EventBridge',
    subtitle: '8:00 AM IST',
    icon: Clock,
    color: 'text-amber-600 dark:text-amber-300 bg-amber-500/10 border-amber-500/25',
  },
  {
    title: 'AWS Lambda',
    subtitle: 'Python',
    icon: Cpu,
    color: 'text-blue-600 dark:text-blue-300 bg-blue-500/10 border-blue-500/25',
  },
  {
    title: 'Open-Meteo',
    subtitle: 'Weather API',
    icon: CloudRain,
    color: 'text-cyan-600 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  },
  {
    title: 'Amazon SNS',
    subtitle: 'Email Alert',
    icon: Mail,
    color: 'text-purple-600 dark:text-purple-300 bg-purple-500/10 border-purple-500/25',
  },
];

export default function WeatherArchitecture() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800/90 dark:bg-[#050816]/80">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Serverless Pipeline Flow
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
          <Activity className="h-3 w-3" />
          CloudWatch Logs
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:items-center">
        {NODES.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.title} className="flex flex-col items-center sm:flex-row">
              <div
                className={`flex w-full flex-1 flex-col items-center rounded-xl border px-2 py-2.5 text-center ${node.color}`}
              >
                <Icon className="h-4 w-4" />
                <span className="mt-1.5 font-display text-[11px] font-bold leading-tight text-slate-900 dark:text-white">
                  {node.title}
                </span>
                <span className="mt-0.5 font-mono text-[10px] opacity-80">
                  {node.subtitle}
                </span>
              </div>
              {index < NODES.length - 1 && (
                <>
                  <ArrowRight className="mx-1 hidden h-3.5 w-3.5 shrink-0 text-slate-400 sm:block dark:text-slate-500" />
                  <ArrowDown className="my-1 h-3.5 w-3.5 shrink-0 text-slate-400 sm:hidden dark:text-slate-500" />
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
