import React, { useEffect } from 'react';
import { X, Cpu, Globe, ShieldCheck, Sparkles, ArrowRight, Layers, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: 'dark' | 'light';
}

const PIPELINE_STEPS = [
  {
    title: 'Query Planning',
    icon: Cpu,
    desc: 'Decomposes the topic into intent, sub-tasks, quantitative needs, and ambiguity checks.',
    accent: 'text-cyan-400',
  },
  {
    title: 'Web Retrieval',
    icon: Globe,
    desc: 'Gathers authoritative docs, research papers, and benchmarks with live search grounding.',
    accent: 'text-blue-400',
  },
  {
    title: 'Verification Layer',
    icon: ShieldCheck,
    desc: 'Scores source authority, checks numeric alignment, and surfaces cross-source conflicts.',
    accent: 'text-purple-400',
  },
  {
    title: 'Gemini Synthesis',
    icon: Sparkles,
    desc: 'Produces the structured report, APA/MLA/BibTeX ledger, charts, and interactive models.',
    accent: 'text-emerald-400',
  },
];

const TECH_STACK = [
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Express SSE Proxy',
  'Gemini 3.8 Flash',
  'Search Grounding',
  'Recharts',
  'Three.js / R3F',
];

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({
  isOpen,
  onClose,
  theme = 'dark',
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isLight = theme === 'light';

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className={cn(
            'w-full max-w-2xl rounded-2xl border backdrop-blur-2xl p-6 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto',
            isLight
              ? 'bg-white/95 border-slate-200 text-slate-800 shadow-[0_24px_60px_rgba(15,23,42,0.18)]'
              : 'bg-black/92 border-cyan-500/30 text-white shadow-[0_0_55px_rgba(6,182,212,0.2)]'
          )}
        >
          {/* Header */}
          <div className={cn('flex items-start justify-between border-b pb-4', isLight ? 'border-slate-200' : 'border-white/10')}>
            <div className="flex items-center gap-3">
              <div className={cn(
                'p-2.5 rounded-xl border',
                isLight ? 'bg-cyan-50 border-cyan-200 text-cyan-700' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
              )}>
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-black text-lg tracking-wide uppercase">
                  How Lumen AI Works
                </h3>
                <p className={cn('text-xs font-mono', isLight ? 'text-slate-500' : 'text-cyan-400/80')}>
                  System architecture &amp; production cost-control design
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className={cn(
                'p-1.5 rounded-lg transition-colors cursor-pointer',
                isLight ? 'hover:bg-slate-100 text-slate-500 hover:text-slate-900' : 'hover:bg-white/10 text-white/50 hover:text-white'
              )}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 4-Stage Pipeline */}
          <div className="space-y-3">
            <h4 className={cn('text-[11px] font-mono font-bold uppercase tracking-widest', isLight ? 'text-slate-500' : 'text-white/50')}>
              Research Pipeline
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PIPELINE_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className={cn(
                      'p-3.5 rounded-xl border relative flex flex-col gap-2',
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={cn('w-4 h-4', step.accent)} />
                      {idx < PIPELINE_STEPS.length - 1 && (
                        <ArrowRight className={cn('w-3.5 h-3.5 hidden lg:block', isLight ? 'text-slate-300' : 'text-white/25')} />
                      )}
                    </div>
                    <div className="text-xs font-bold leading-tight">{step.title}</div>
                    <p className={cn('text-[11px] leading-relaxed', isLight ? 'text-slate-600' : 'text-white/60')}>
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2.5">
            <h4 className={cn('text-[11px] font-mono font-bold uppercase tracking-widest', isLight ? 'text-slate-500' : 'text-white/50')}>
              Core Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className={cn(
                    'px-2.5 py-1 rounded-lg border text-[11px] font-mono',
                    isLight
                      ? 'bg-slate-100 border-slate-200 text-slate-700'
                      : 'bg-white/5 border-white/10 text-white/80'
                  )}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Production Cost Controls */}
          <div className={cn(
            'p-4 rounded-xl border space-y-2',
            isLight ? 'bg-cyan-50/60 border-cyan-200 text-slate-700' : 'bg-cyan-950/20 border-cyan-500/25 text-white/80'
          )}>
            <h4 className={cn('text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2', isLight ? 'text-cyan-800' : 'text-cyan-300')}>
              <Lock className="w-4 h-4" />
              Why Cached Demos &amp; Rate Limiting?
            </h4>
            <p className="text-xs leading-relaxed">
              Multi-step grounded research runs invoke multiple search and synthesis calls per query. To keep this public portfolio fast, reliable, and free from runaway API spend:
            </p>
            <ul className="text-xs space-y-1 list-disc pl-5 opacity-90">
              <li><strong>Zero-API Default Mode:</strong> 3 pre-cached sample reports replay the full agent progress stream locally with no API cost.</li>
              <li><strong>Server-Verified Recruiter Cap:</strong> A timing-safe passcode unlocks up to 3 live queries per session, enforced on the backend.</li>
              <li><strong>Memory-Only BYOK:</strong> Developers can test unlimited live queries using their own Gemini key scoped strictly to each request.</li>
              <li><strong>Sliding-Window Limits:</strong> Burst and daily rate caps protect the Express SSE proxy against automated traffic spikes.</li>
            </ul>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-black transition-all cursor-pointer"
            >
              Got It
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
