import { useEffect, useState } from 'react';
import { Menu, X, Mail, PenLine } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#facts', label: 'The Facts' },
  { href: '#scenarios', label: 'LWSD Scenarios' },
  { href: '#action-center', label: 'Take Action' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#yard-signs', label: 'Yard Signs' },
  { href: '#faq', label: 'FAQ' },
];

export function NavBar({ feedbackUrl }: { feedbackUrl: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled ? 'border-navy-100 bg-white/95 shadow-sm backdrop-blur' : 'border-transparent bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy font-display text-sm font-black text-gold">
            CM
          </span>
          <span className="hidden font-display text-sm font-extrabold leading-tight text-navy sm:block">
            Save Christa McAuliffe
            <span className="block text-[11px] font-bold uppercase tracking-wider text-crimson">Elementary — LWSD</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-navy-500 transition hover:bg-navy-50 hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={feedbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-crimson px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-crimson-dark md:inline-flex"
          >
            <PenLine className="h-4 w-4" />
            Submit LWSD Feedback
          </a>
          <a
            href="#action-center"
            className="hidden items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600 xl:inline-flex"
          >
            <Mail className="h-4 w-4" />
            Sign Petition
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="rounded-md p-2 text-navy transition hover:bg-navy-50 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="animate-slide-down border-t border-navy-100 bg-white px-4 pb-4 pt-2 lg:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2.5 text-base font-semibold text-navy transition hover:bg-navy-50"
            >
              {item.label}
            </a>
          ))}
          <a
            href={feedbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-crimson px-4 py-3 text-sm font-bold text-white"
          >
            <PenLine className="h-4 w-4" />
            Submit LWSD Feedback
          </a>
        </nav>
      )}
    </header>
  );
}
