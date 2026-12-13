import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { CopyButton } from './CopyButton';
import { COMMENT_SCRIPT } from '@/lib/campaign';

export function CommentTimer() {
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            setRunning(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [running]);

  const reset = () => {
    setRunning(false);
    setSeconds(60);
  };

  const pct = (seconds / 60) * 100;
  const danger = seconds <= 10;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-2xl border border-navy-100 bg-[#F8FAFC] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-extrabold text-navy">Your 60-Second Comment</h3>
          <CopyButton
            text={COMMENT_SCRIPT}
            label="Copy Script"
            className="bg-navy text-white hover:bg-navy-600"
          />
        </div>
        <div className="mt-5 max-h-[420px] overflow-auto rounded-xl border border-navy-100 bg-white p-6 text-2xl font-semibold leading-relaxed tracking-wide text-navy sm:text-3xl sm:leading-[1.6]">
          {COMMENT_SCRIPT.split(/(\[NAME\])/).map((part, i) =>
            part === '[NAME]' ? (
              <span key={i} className="rounded bg-gold-50 px-1 text-gold-dark">
                [NAME]
              </span>
            ) : (
              <span key={i}>{part}</span>
            ),
          )}
        </div>
        <p className="mt-3 text-sm text-navy-400">
          Teleprompter tip: paste this into the official feedback form too — written comments count just as much as
          spoken ones.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-navy-100 bg-navy p-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-gold-light">Podium Timer</p>
        <div
          className={`mt-6 flex h-40 w-40 items-center justify-center rounded-full border-8 transition-colors duration-300 ${
            danger ? 'border-crimson' : 'border-gold'
          }`}
        >
          <span
            className={`font-display text-5xl font-black tabular-nums ${danger ? 'animate-pulse-gentle text-crimson-light' : 'text-white'}`}
          >
            {seconds}
          </span>
        </div>
        <div className="mt-4 h-2 w-full max-w-[220px] overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${danger ? 'bg-crimson' : 'bg-gold'}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-8 flex items-center gap-3">
          <button
            onClick={() => setRunning(!running)}
            disabled={seconds === 0}
            className={`inline-flex items-center gap-2 rounded-lg px-6 py-3 text-base font-bold transition disabled:opacity-40 ${
              running ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gold text-navy hover:bg-gold-light'
            }`}
          >
            {running ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            {running ? 'Pause' : seconds === 60 ? 'Start' : 'Resume'}
          </button>
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-5 py-3 text-base font-bold text-white transition hover:border-white/60 hover:bg-white/5"
          >
            <RotateCcw className="h-5 w-5" />
            Reset
          </button>
        </div>
        <p className="mt-6 max-w-[240px] text-xs leading-relaxed text-navy-200">
          Public comment is typically limited to two minutes at LWSD Board meetings — 60 seconds keeps you safe and
          punchy.
        </p>
      </div>
    </div>
  );
}
