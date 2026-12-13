import { Megaphone, ArrowRight, ExternalLink, X } from 'lucide-react';
import type { SiteSettings } from '@/lib/supabase';

export function AlertBanner({ settings, onDismiss }: { settings: SiteSettings; onDismiss: () => void }) {
  if (settings.banner_enabled !== 'true') return null;

  return (
    <div className="bg-crimson text-white">
      <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-3 sm:items-center sm:px-6 lg:px-8">
        <Megaphone className="mt-0.5 h-5 w-5 shrink-0 animate-pulse-gentle text-gold-light sm:mt-0" />
        <p className="flex-1 text-sm font-semibold leading-snug sm:text-base">{settings.banner_text}</p>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#action-center"
            className="hidden items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-bold text-crimson transition hover:bg-gold-50 sm:inline-flex"
          >
            {settings.banner_cta_label}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={settings.feedback_url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-md border border-white/40 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/10 md:inline-flex"
          >
            Official Feedback Portal
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            onClick={onDismiss}
            aria-label="Dismiss alert"
            className="rounded-md p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
