import { useState } from 'react';
import { Mail, Timer, HelpCircle, ExternalLink } from 'lucide-react';
import { EmailGenerator } from './EmailGenerator';
import { CommentTimer } from './CommentTimer';
import { PointedQuestions } from './PointedQuestions';
import type { SiteSettings } from '@/lib/supabase';

const TABS = [
  { id: 'email', label: 'Email Generator', icon: Mail },
  { id: 'comment', label: '60-Second Comment', icon: Timer },
  { id: 'questions', label: 'Pointed Questions', icon: HelpCircle },
] as const;

export function ActionCenter({ settings }: { settings: SiteSettings }) {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('email');

  return (
    <section id="action-center" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-crimson">Parent Action Center</p>
          <h2 className="mt-2 font-display text-3xl font-black leading-tight text-navy sm:text-4xl">
            Three Ways to Fight Back Before December 18
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy-400">
            Every email, every comment, every question matters. The Board reads all of it before the March 22, 2027
            recommendation.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 rounded-2xl border border-navy-100 bg-[#F8FAFC] p-2">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all sm:text-base ${
                tab === id
                  ? 'bg-navy text-white shadow-md'
                  : 'text-navy-500 hover:bg-navy-50 hover:text-navy'
              }`}
            >
              <Icon className={`h-4 w-4 ${tab === id ? 'text-gold-light' : ''}`} />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{label.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === 'email' && <EmailGenerator settings={settings} />}
          {tab === 'comment' && <CommentTimer />}
          {tab === 'questions' && <PointedQuestions />}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-crimson/20 bg-crimson-50 p-6 sm:flex-row">
          <p className="text-center text-sm font-semibold leading-relaxed text-navy sm:text-left">
            Done with all three? Submit the official district form too — it's the record the Board officially counts.
          </p>
          <a
            href={settings.feedback_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-crimson px-5 py-3 text-sm font-bold text-white transition hover:bg-crimson-dark"
          >
            <ExternalLink className="h-4 w-4" />
            Official LWSD Feedback Portal
          </a>
        </div>
      </div>
    </section>
  );
}
