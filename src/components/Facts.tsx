import { School, Users, Bus, Landmark } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { FactCard } from '@/lib/supabase';

const ICONS: Record<string, LucideIcon> = { School, Users, Bus, Landmark };

export function Facts({ facts }: { facts: FactCard[] }) {
  return (
    <section id="facts" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-crimson">The Facts</p>
        <h2 className="mt-2 font-display text-3xl font-black leading-tight text-navy sm:text-4xl">
          Why Closing McAuliffe Doesn't Make Sense
        </h2>
        <p className="mt-3 text-base leading-relaxed text-navy-400">
          Four reasons the Eastlake Learning Area draft scenarios fail McAuliffe families — all drawn from LWSD's own
          data.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {facts.map((fact, idx) => {
          const Icon = ICONS[fact.icon] ?? School;
          return (
            <div
              key={fact.id}
              className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl sm:p-8"
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-navy-50 transition-colors group-hover:bg-gold-50" />
              <div className="relative">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-4xl font-black text-navy-100">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display text-xl font-extrabold leading-snug text-navy">{fact.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-navy-500">{fact.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
