import { Heart, Lock } from 'lucide-react';

export function Footer({ onAdminClick }: { onAdminClick: () => void }) {
  return (
    <footer className="bg-navy-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy font-display text-sm font-black text-gold">
              CM
            </span>
            <div className="text-left">
              <p className="font-display text-base font-extrabold text-white">Save Christa McAuliffe Elementary</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">Kids Over Real Estate</p>
            </div>
          </div>

          <p className="flex max-w-xl items-center justify-center gap-1.5 text-sm leading-relaxed text-navy-200">
            A grassroots parent campaign in Sammamish, WA. Not affiliated with or endorsed by the Lake Washington
            School District.
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs text-navy-300">
            <Heart className="h-3.5 w-3.5 text-crimson-light" />
            Built by parents, for our neighborhood school.
          </p>

          <button
            onClick={onAdminClick}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-navy-200 transition hover:border-white/40 hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin Login
          </button>
        </div>
      </div>
    </footer>
  );
}
