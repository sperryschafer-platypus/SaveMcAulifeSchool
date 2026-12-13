import { ExternalLink, Scale, ShieldCheck, Home } from 'lucide-react';
import type { SiteSettings } from '@/lib/supabase';

export function Scenarios({ settings }: { settings: SiteSettings }) {
  return (
    <section id="scenarios" className="bg-navy py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-light">LWSD Scenarios</p>
          <h2 className="mt-2 font-display text-3xl font-black leading-tight text-white sm:text-4xl">
            What's in LWSD's December 2026 Proposal?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy-100">
            Summary of the official December 7, 2026 Board Study Session findings for the{' '}
            <strong className="text-white">Eastlake Learning Area</strong>.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-crimson text-white">
              <Scale className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-extrabold text-white">Eastlake Scenarios A &amp; B</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-navy-100">
              Propose closing <strong className="text-gold-light">McAuliffe ES or Smith ES</strong> and merging them
              into one boundary, alongside boundary shifts involving Blackwell ES, Mead ES, and Dickinson ES (Redmond
              Learning Area).
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-extrabold text-white">What Parents Should Demand</h3>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-navy-100">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" />
                Keep McAuliffe open
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" />
                Reject Scenarios A &amp; B's closure option
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" />
                Require a transparent renovation-vs.-sale cost breakdown
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" />
                Account for permitted new housing construction in Sammamish
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border-2 border-gold/50 bg-gold/10 p-6 backdrop-blur-sm sm:p-8">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold-light">
                <Home className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-white">Read the Official Source</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-navy-100">
                Review the December 2026 open house scenarios directly on the district's realignment page, then submit
                your feedback before December 18.
              </p>
            </div>
            <a
              href={settings.scenarios_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-navy-50"
            >
              <ExternalLink className="h-4 w-4" />
              View December 2026 Scenarios
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
