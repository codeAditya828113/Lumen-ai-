import React, { useEffect, useState } from 'react';
import { Lock, KeyRound, Eye, EyeOff, X, ShieldCheck, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { verifyRecruiterPasscode } from '../../services/gemini';

interface UnlockLiveResearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'passcode' | 'byok';
  theme?: 'dark' | 'light';
  recruiterToken: string | null;
  runsRemaining: number;
  maxRuns: number;
  userApiKey: string | null;
  pendingQuery?: string | null;
  onUnlockPasscode: (token: string, remainingRuns: number, maxRuns: number) => void;
  onSaveByokKey: (key: string | null) => void;
  onExploreDemo?: () => void;
}

export const UnlockLiveResearchModal: React.FC<UnlockLiveResearchModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'passcode',
  theme = 'dark',
  recruiterToken,
  runsRemaining,
  maxRuns,
  userApiKey,
  pendingQuery,
  onUnlockPasscode,
  onSaveByokKey,
  onExploreDemo,
}) => {
  const [activeTab, setActiveTab] = useState<'passcode' | 'byok'>(initialTab);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [passcodeError, setPasscodeError] = useState<string | null>(null);

  const [apiKeyInput, setApiKeyInput] = useState(userApiKey || '');
  const [showApiKey, setShowApiKey] = useState(false);
  const [byokError, setByokError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setPasscodeError(null);
      setByokError(null);
      setApiKeyInput(userApiKey || '');
    }
  }, [isOpen, initialTab, userApiKey]);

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
  const isCapExhausted = runsRemaining <= 0;

  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passcodeInput.trim();
    if (!trimmed) {
      setPasscodeError('Please enter your recruiter passcode.');
      return;
    }
    if (isCapExhausted) {
      setPasscodeError('This session already used all 3 live recruiter queries. Switch to "Use Your Own API Key" or explore the cached demos.');
      return;
    }

    setIsVerifying(true);
    setPasscodeError(null);
    try {
      const result = await verifyRecruiterPasscode(trimmed);
      setPasscodeInput('');
      onUnlockPasscode(result.token, result.remainingRuns, result.maxRuns);
      onClose();
    } catch (err: any) {
      setPasscodeError(err?.message || 'Could not verify passcode. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleByokSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = apiKeyInput.trim();
    if (!trimmed) {
      setByokError('Enter a Gemini API key or click "Clear Key" to return to demo mode.');
      return;
    }
    if (trimmed.length < 10 || /\s/.test(trimmed)) {
      setByokError('That API key format looks invalid. Please paste a valid Gemini API key with no spaces.');
      return;
    }
    setByokError(null);
    onSaveByokKey(trimmed);
    onClose();
  };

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
            'w-full max-w-lg rounded-2xl border backdrop-blur-2xl p-6 shadow-2xl relative space-y-5 overflow-hidden',
            isLight
              ? 'bg-white/95 border-slate-200 text-slate-800 shadow-[0_24px_60px_rgba(15,23,42,0.18)]'
              : 'bg-black/92 border-cyan-500/30 text-white shadow-[0_0_55px_rgba(6,182,212,0.22)]'
          )}
        >
          {/* Header */}
          <div className={cn('flex items-start justify-between border-b pb-4', isLight ? 'border-slate-200' : 'border-white/10')}>
            <div className="flex items-center gap-3">
              <div className={cn(
                'p-2.5 rounded-xl border',
                isLight ? 'bg-cyan-50 border-cyan-200 text-cyan-700' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
              )}>
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-black text-lg tracking-wide uppercase">
                  Unlock Live Research
                </h3>
                <p className={cn('text-xs font-mono', isLight ? 'text-slate-500' : 'text-cyan-400/80')}>
                  Portfolio quota protection active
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

          {pendingQuery && (
            <div className={cn(
              'px-3.5 py-2.5 rounded-xl border text-xs flex items-start gap-2',
              isLight ? 'bg-slate-50 border-slate-200 text-slate-600' : 'bg-white/5 border-white/10 text-white/70'
            )}>
              <Sparkles className={cn('w-3.5 h-3.5 shrink-0 mt-0.5', isLight ? 'text-cyan-600' : 'text-cyan-400')} />
              <div className="min-w-0">
                <span className="font-mono uppercase text-[10px] tracking-wider opacity-70 block">Queued custom query</span>
                <span className="truncate block font-medium">{pendingQuery}</span>
              </div>
            </div>
          )}

          {/* Tab Switcher */}
          <div className={cn(
            'grid grid-cols-2 gap-1.5 p-1 rounded-xl border',
            isLight ? 'bg-slate-100 border-slate-200' : 'bg-white/5 border-white/10'
          )}>
            <button
              type="button"
              onClick={() => setActiveTab('passcode')}
              className={cn(
                'py-2 px-3 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer',
                activeTab === 'passcode'
                  ? isLight
                    ? 'bg-white text-cyan-700 shadow-sm border border-cyan-200'
                    : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : isLight
                    ? 'text-slate-500 hover:text-slate-800 border border-transparent'
                    : 'text-white/50 hover:text-white border border-transparent'
              )}
            >
              <Lock className="w-3.5 h-3.5" />
              Recruiter Passcode
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('byok')}
              className={cn(
                'py-2 px-3 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer',
                activeTab === 'byok'
                  ? isLight
                    ? 'bg-white text-purple-700 shadow-sm border border-purple-200'
                    : 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : isLight
                    ? 'text-slate-500 hover:text-slate-800 border border-transparent'
                    : 'text-white/50 hover:text-white border border-transparent'
              )}
            >
              <KeyRound className="w-3.5 h-3.5" />
              Use Your Own API Key
            </button>
          </div>

          {/* Tab 1: Recruiter Passcode */}
          {activeTab === 'passcode' && (
            <form onSubmit={handlePasscodeSubmit} className="space-y-4">
              {isCapExhausted ? (
                <div className={cn(
                  'p-4 rounded-xl border text-xs space-y-2',
                  isLight ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                )}>
                  <p className="font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    Session limit reached (0/{maxRuns} live runs left)
                  </p>
                  <p className="opacity-85 leading-relaxed">
                    To protect API quota on this public portfolio, live calls using the owner&apos;s key are capped at {maxRuns} per browser session. You can still explore all 3 cached demo reports or switch to your own Gemini API key.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {onExploreDemo && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onExploreDemo();
                        }}
                        className={cn(
                          'px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase cursor-pointer border transition-colors',
                          isLight ? 'bg-white border-amber-300 text-amber-900 hover:bg-amber-100' : 'bg-white/10 border-amber-400/30 text-amber-100 hover:bg-white/20'
                        )}
                      >
                        Explore Cached Demos
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveTab('byok')}
                      className="px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase bg-purple-500 hover:bg-purple-400 text-white cursor-pointer transition-colors"
                    >
                      Switch to Own Key
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className={cn('text-xs leading-relaxed', isLight ? 'text-slate-600' : 'text-white/70')}>
                    Enter the recruiter access code to unlock up to <strong>{maxRuns} live Gemini-powered research runs</strong> for this browser session. Verified server-side — never stored in plain browser storage.
                  </p>

                  {recruiterToken && (
                    <div className={cn(
                      'px-3.5 py-2.5 rounded-xl border text-xs font-mono flex items-center gap-2',
                      isLight ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    )}>
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Active session unlocked — {runsRemaining}/{maxRuns} live runs left</span>
                    </div>
                  )}

                  <div className="relative">
                    <input
                      type={showPasscode ? 'text' : 'password'}
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      placeholder="Enter recruiter passcode"
                      autoComplete="off"
                      className={cn(
                        'w-full rounded-xl border py-3 pl-4 pr-11 text-sm font-mono focus:outline-none transition-colors',
                        isLight
                          ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-cyan-500'
                          : 'bg-black/60 border-white/15 text-white placeholder:text-white/30 focus:border-cyan-400'
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasscode((v) => !v)}
                      className={cn(
                        'absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded cursor-pointer',
                        isLight ? 'text-slate-400 hover:text-slate-700' : 'text-white/40 hover:text-white'
                      )}
                      aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                    >
                      {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {passcodeError && (
                    <div className="text-xs text-red-400 flex items-start gap-2 bg-red-500/10 border border-red-500/25 rounded-xl px-3 py-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{passcodeError}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <span className={cn('text-[11px] font-mono', isLight ? 'text-slate-400' : 'text-white/40')}>
                      Remaining: {runsRemaining}/{maxRuns} runs
                    </span>
                    <button
                      type="submit"
                      disabled={isVerifying || !passcodeInput.trim()}
                      className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all cursor-pointer flex items-center gap-2"
                    >
                      {isVerifying && (
                        <span className="w-3.5 h-3.5 border-2 border-black/25 border-t-black rounded-full animate-spin" />
                      )}
                      {isVerifying ? 'Verifying...' : 'Unlock Live Mode'}
                    </button>
                  </div>
                </>
              )}
            </form>
          )}

          {/* Tab 2: Bring Your Own Gemini API Key */}
          {activeTab === 'byok' && (
            <form onSubmit={handleByokSubmit} className="space-y-4">
              <p className={cn('text-xs leading-relaxed', isLight ? 'text-slate-600' : 'text-white/70')}>
                Use your own Gemini API key to run unlimited live research queries directly against Google&apos;s Gemini API through this app&apos;s proxy without hitting the portfolio demo cap.
              </p>

              <div className={cn(
                'p-3 rounded-xl border text-[11px] leading-relaxed flex items-start gap-2.5',
                isLight ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200'
              )}>
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Privacy note:</strong> Your API key is held strictly in browser memory (React state) for this session. It is never saved to localStorage/sessionStorage, never logged, and never forwarded to any third-party server.
                </span>
              </div>

              <div className="relative">
                <input
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="AIza..."
                  autoComplete="off"
                  spellCheck={false}
                  className={cn(
                    'w-full rounded-xl border py-3 pl-4 pr-11 text-sm font-mono focus:outline-none transition-colors',
                    isLight
                      ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-purple-500'
                      : 'bg-black/60 border-white/15 text-white placeholder:text-white/30 focus:border-purple-400'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey((v) => !v)}
                  className={cn(
                    'absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded cursor-pointer',
                    isLight ? 'text-slate-400 hover:text-slate-700' : 'text-white/40 hover:text-white'
                  )}
                  aria-label={showApiKey ? 'Hide API key' : 'Show API key'}
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {byokError && (
                <div className="text-xs text-red-400 flex items-start gap-2 bg-red-500/10 border border-red-500/25 rounded-xl px-3 py-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{byokError}</span>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                {userApiKey ? (
                  <button
                    type="button"
                    onClick={() => {
                      onSaveByokKey(null);
                      setApiKeyInput('');
                    }}
                    className={cn(
                      'px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border cursor-pointer transition-colors',
                      isLight ? 'border-slate-300 text-slate-600 hover:bg-slate-100' : 'border-white/15 text-white/60 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    Clear Key
                  </button>
                ) : (
                  <span className={cn('text-[11px] font-mono', isLight ? 'text-slate-400' : 'text-white/40')}>
                    Cleared automatically on tab close
                  </span>
                )}
                <button
                  type="submit"
                  disabled={!apiKeyInput.trim()}
                  className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-purple-500 hover:bg-purple-400 disabled:opacity-50 text-white shadow-[0_0_20px_rgba(168,85,247,0.35)] transition-all cursor-pointer"
                >
                  Activate Key
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
