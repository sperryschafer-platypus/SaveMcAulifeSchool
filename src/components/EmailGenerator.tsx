import { useMemo, useState } from 'react';
import { Mail, ExternalLink } from 'lucide-react';
import { CopyButton } from './CopyButton';
import { buildEmailBody, mailtoLink, EMAIL_SUBJECT } from '@/lib/campaign';
import type { SiteSettings } from '@/lib/supabase';

const inputCls =
  'w-full rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-[15px] text-navy placeholder:text-navy-300 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20';

export function EmailGenerator({ settings }: { settings: SiteSettings }) {
  const [name, setName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [note, setNote] = useState('');
  const [recipients, setRecipients] = useState(settings.recipient_emails);

  const body = useMemo(() => buildEmailBody(name, neighborhood, note), [name, neighborhood, note]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
      <div className="space-y-5">
        <div className="rounded-2xl border border-navy-100 bg-[#F8FAFC] p-6">
          <h3 className="font-display text-lg font-extrabold text-navy">Your details</h3>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="parent-name" className="mb-1.5 block text-sm font-semibold text-navy">
                Parent name
              </label>
              <input
                id="parent-name"
                className={inputCls}
                placeholder="Jane Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="neighborhood" className="mb-1.5 block text-sm font-semibold text-navy">
                Neighborhood / street
              </label>
              <input
                id="neighborhood"
                className={inputCls}
                placeholder="e.g., Highland Drive area, SE 8th St"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="custom-note" className="mb-1.5 block text-sm font-semibold text-navy">
                Custom note (optional)
              </label>
              <textarea
                id="custom-note"
                rows={3}
                className={inputCls}
                placeholder="Add a personal detail — how many kids you have, how long you've lived here, what the school means to your family…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="recipients" className="mb-1.5 block text-sm font-semibold text-navy">
                Recipients (comma-separated)
              </label>
              <textarea
                id="recipients"
                rows={2}
                className={`${inputCls} font-mono text-sm`}
                value={recipients}
                onChange={(e) => setRecipients(e.target.value)}
              />
              <p className="mt-1.5 text-xs text-navy-400">
                Pre-addressed to the Boundary Committee. Organizers can add School Board member emails in the Admin
                panel.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <a
            href={mailtoLink(recipients, EMAIL_SUBJECT, body)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-crimson px-5 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-crimson-dark"
          >
            <Mail className="h-5 w-5" />
            Open in Email App
          </a>
          <a
            href={settings.feedback_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-navy px-5 py-3 text-sm font-bold text-navy transition hover:bg-navy-50"
          >
            <ExternalLink className="h-4 w-4" />
            Also Submit Official LWSD Feedback
          </a>
          <div className="grid grid-cols-2 gap-2.5">
            <CopyButton
              text={body}
              label="Copy Email Body"
              className="bg-navy text-white hover:bg-navy-600"
            />
            <CopyButton
              text={recipients}
              label="Copy Recipients"
              className="border-2 border-navy-200 bg-white text-navy hover:border-navy"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col rounded-2xl border border-navy-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-navy-100 px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Subject</p>
            <p className="truncate text-sm font-bold text-navy">{EMAIL_SUBJECT}</p>
          </div>
          <span className="ml-3 inline-flex shrink-0 items-center rounded-full bg-gold-50 px-3 py-1 text-xs font-bold text-gold-dark">
            To: {recipients.split(/[,;\s]+/).filter(Boolean).length} recipient(s)
          </span>
        </div>
        <div className="flex-1 overflow-auto whitespace-pre-wrap px-6 py-5 text-[15px] leading-relaxed text-navy-500">
          {body}
        </div>
      </div>
    </div>
  );
}
