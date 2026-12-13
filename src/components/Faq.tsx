import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import type { FaqItem } from '@/lib/supabase';

export function Faq({ items, sourceUrl }: { items: FaqItem[]; sourceUrl: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-crimson">Parent FAQ</p>
          <h2 className="mt-2 font-display text-3xl font-black leading-tight text-navy sm:text-4xl">
            Questions Every McAuliffe Family Is Asking
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-navy-400">
            Answers reference the official{' '}
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-crimson hover:underline"
            >
              LWSD Realignment FAQ <ExternalLink className="h-3.5 w-3.5" />
            </a>{' '}
            and Policy 6883 (School Closure).
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`overflow-hidden rounded-xl border transition-colors ${
                open === idx ? 'border-navy-200 bg-[#F8FAFC]' : 'border-navy-100 bg-white'
              }`}
            >
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-base font-extrabold text-navy sm:text-lg">{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-navy-400 transition-transform duration-200 ${
                    open === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open === idx && (
                <div className="animate-slide-down px-6 pb-6">
                  <p className="text-[15px] leading-relaxed text-navy-500">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
