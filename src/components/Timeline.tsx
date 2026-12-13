import { CalendarPlus, AlertTriangle, MapPin } from 'lucide-react';
import { downloadIcs } from '@/lib/ics';
import type { TimelineItem } from '@/lib/supabase';

export function Timeline({ items }: { items: TimelineItem[] }) {
  if (items.length === 0) {
    return (
      <section id="timeline" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-center text-navy-400">Loading timeline…</p>
      </section>
    );
  }

  return (
    <section id="timeline" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-crimson">Timeline</p>
          <h2 className="mt-2 font-display text-3xl font-black leading-tight text-navy sm:text-4xl">
            Official LWSD Realignment Timeline &amp; Key Dates
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy-400">
            From lwsd.org/realignment/boundary-enrollment-realignment-timeline. Add every date to your calendar —
            turnout at each step is how we win.
          </p>
        </div>

        <div className="relative mt-12">
          <div className="absolute left-[19px] top-0 h-full w-0.5 bg-navy-100 sm:left-1/2 sm:-translate-x-px" />
          <div className="space-y-8">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className={`relative flex gap-6 sm:w-1/2 ${idx % 2 === 0 ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10'}`}
              >
                <div
                  className={`absolute left-[11px] top-1 z-10 flex h-4 w-4 items-center justify-center sm:left-auto ${
                    idx % 2 === 0 ? 'sm:-right-[9px]' : 'sm:-left-[9px]'
                  }`}
                >
                  <span
                    className={`h-4 w-4 rounded-full border-4 ${
                      item.is_urgent ? 'animate-pulse-gentle border-crimson bg-crimson-50' : 'border-gold bg-white'
                    }`}
                  />
                </div>

                <div
                  className={`ml-12 flex-1 rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-md sm:ml-0 ${
                    item.is_urgent ? 'border-crimson/40 ring-2 ring-crimson/20' : 'border-navy-100'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p
                        className={`inline-flex items-center gap-1.5 font-display text-sm font-black uppercase tracking-wide ${
                          item.is_urgent ? 'text-crimson' : 'text-gold-dark'
                        }`}
                      >
                        {item.is_urgent && <AlertTriangle className="h-4 w-4" />}
                        {item.date_label}
                        {item.is_urgent && ' — URGENT'}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-extrabold leading-snug text-navy">{item.title}</h3>
                    </div>
                    <button
                      onClick={() => downloadIcs(item)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-navy-200 px-3 py-2 text-xs font-bold text-navy transition hover:border-navy hover:bg-navy-50"
                    >
                      <CalendarPlus className="h-4 w-4" />
                      Add to Calendar
                    </button>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-navy-500">{item.description}</p>
                  {item.location && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
