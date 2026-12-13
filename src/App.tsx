import { useCallback, useEffect, useState } from 'react';
import { supabase, loadSettings, loadTimeline, loadFacts, loadFaq, loadYardSigns } from '@/lib/supabase';
import type { SiteSettings, TimelineItem, FactCard, FaqItem, YardSign } from '@/lib/supabase';
import { AlertBanner } from '@/components/AlertBanner';
import { NavBar } from '@/components/NavBar';
import { Hero } from '@/components/Hero';
import { Facts } from '@/components/Facts';
import { Scenarios } from '@/components/Scenarios';
import { ActionCenter } from '@/components/ActionCenter';
import { Timeline } from '@/components/Timeline';
import { YardSigns } from '@/components/YardSigns';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { AdminLogin } from '@/components/AdminLogin';
import { AdminDrawer } from '@/components/AdminDrawer';

export default function App() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [facts, setFacts] = useState<FactCard[]>([]);
  const [faq, setFaq] = useState<FaqItem[]>([]);
  const [signs, setSigns] = useState<YardSign[]>([]);
  const [showLogin, setShowLogin] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const refresh = useCallback(async () => {
    const [s, t, f, q, y] = await Promise.all([loadSettings(), loadTimeline(), loadFacts(), loadFaq(), loadYardSigns()]);
    setSettings(s);
    setTimeline(t);
    setFacts(f);
    setFaq(q);
    setSigns(y);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN') {
        setShowLogin(false);
        setShowDrawer(true);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (!settings) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-navy-100 border-t-crimson" />
          <p className="mt-4 text-sm font-semibold text-navy-400">Loading campaign…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <AlertBanner settings={settings} onDismiss={() => setBannerDismissed(true)} />
      <NavBar feedbackUrl={settings.feedback_url} />

      <main>
        <Hero settings={settings} />
        <Facts facts={facts} />
        <Scenarios settings={settings} />
        <ActionCenter settings={settings} />
        <Timeline items={timeline} />
        <YardSigns signs={signs} />
        <Faq items={faq} sourceUrl={settings.faq_source_url} />
      </main>

      <Footer
        onAdminClick={() => {
          supabase.auth.getSession().then(({ data }) => {
            if (data.session) setShowDrawer(true);
            else setShowLogin(true);
          });
        }}
      />

      {showLogin && <AdminLogin onSuccess={() => setShowDrawer(true)} onClose={() => setShowLogin(false)} />}
      <AdminDrawer
        open={showDrawer}
        onClose={() => setShowDrawer(false)}
        settings={settings}
        timeline={timeline}
        facts={facts}
        faq={faq}
        signs={signs}
        onRefresh={() => void refresh()}
      />
    </div>
  );
}
