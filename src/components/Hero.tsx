import { Mail, PenLine, Download, AlertTriangle, Users, Building2, Landmark } from 'lucide-react';
import type { SiteSettings } from '@/lib/supabase';

export function Hero({ settings }: { settings: SiteSettings }) {
  return (
    <section id="top" className="relative overflow-hidden bg-navy">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, #F59E0B 0%, transparent 40%), radial-gradient(circle at 80% 70%, #C81E1E 0%, transparent 45%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5">
            <AlertTriangle className="h-4 w-4 text-gold-light" />
            <span className="text-xs font-bold uppercase tracking-widest text-gold-light sm:text-sm">
              Sammamish, WA — Eastlake Learning Area
            </span>
          </div>

          <h1 className="font-display text-4xl font-black leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Kids Over Real Estate —{' '}
            <span className="text-gold-light">Save Christa McAuliffe Elementary!</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg">
            LWSD's December 2026 Eastlake Learning Area draft scenarios (Scenarios A &amp; B) propose closing either
            McAuliffe ES or Smith ES — even though McAuliffe is at{' '}
            <strong className="font-bold text-white">95% capacity (437 of 460 seats)</strong>. Don't close a thriving
            Sammamish neighborhood school to sell valuable land, push nearby schools to{' '}
            <strong className="font-bold text-gold-light">130% capacity</strong>, or bus elementary kids across major
            highways.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#action-center"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-crimson/30 transition hover:-translate-y-0.5 hover:bg-crimson-dark"
            >
              <Mail className="h-5 w-5" />
              Email LWSD &amp; School Board
            </a>
            <a
              href={settings.feedback_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-base font-bold text-navy shadow-lg shadow-gold/20 transition hover:-translate-y-0.5 hover:bg-gold-light"
            >
              <PenLine className="h-5 w-5" />
              Submit Official LWSD Feedback (Due Dec 18)
            </a>
            <a
              href={settings.yardsign_pdf_url || '#yard-signs'}
              target={settings.yardsign_pdf_url ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 px-6 py-3.5 text-base font-bold text-white transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/5"
            >
              <Download className="h-5 w-5" />
              Download Yard Signs
            </a>
          </div>

          <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: Users, stat: '437 / 460', label: 'Students enrolled' },
              { icon: Building2, stat: '95%', label: 'Building utilization' },
              { icon: AlertTriangle, stat: '126–130%', label: 'Receiving-school load' },
              { icon: Landmark, stat: '0', label: 'Ways to rebuild sold land' },
            ].map(({ icon: Icon, stat, label }) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <Icon className="mb-2 h-5 w-5 text-gold-light" />
                <dt className="font-display text-xl font-extrabold text-white sm:text-2xl">{stat}</dt>
                <dd className="mt-0.5 text-xs font-medium leading-snug text-navy-100">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
