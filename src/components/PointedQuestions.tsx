import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CopyButton } from './CopyButton';
import { POINTED_QUESTIONS } from '@/lib/campaign';

export function PointedQuestions() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      <p className="max-w-3xl text-[15px] leading-relaxed text-navy-400">
        Paste these into the official LWSD feedback form before December 18, 2026. One-click copy — pick the questions
        that matter most to your family.
      </p>
      {POINTED_QUESTIONS.map((cat, idx) => (
        <div key={cat.title} className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm">
          <button
            onClick={() => setOpen(open === idx ? null : idx)}
            className="flex w-full items-center justify-between gap-4 bg-navy-50/50 px-6 py-4 text-left transition hover:bg-navy-50"
          >
            <span className="font-display text-base font-extrabold text-navy sm:text-lg">{cat.title}</span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-navy-400 transition-transform duration-200 ${
                open === idx ? 'rotate-180' : ''
              }`}
            />
          </button>
          {open === idx && (
            <ul className="animate-slide-down divide-y divide-navy-50">
              {cat.questions.map((q) => (
                <li key={q} className="flex items-start justify-between gap-4 px-6 py-4">
                  <p className="text-[15px] leading-relaxed text-navy-500">{q}</p>
                  <CopyButton
                    text={q}
                    label="Copy"
                    className="shrink-0 border border-navy-200 bg-white text-navy hover:border-navy"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
