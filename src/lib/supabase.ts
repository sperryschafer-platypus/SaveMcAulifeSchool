import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SiteSettings {
  banner_enabled: string;
  banner_text: string;
  banner_cta_label: string;
  feedback_url: string;
  petition_url: string;
  yardsign_pdf_url: string;
  recipient_emails: string;
  scenarios_url: string;
  faq_source_url: string;
}

export interface TimelineItem {
  id: string;
  date_label: string;
  title: string;
  description: string;
  is_urgent: boolean;
  start_at: string | null;
  end_at: string | null;
  location: string;
  sort_order: number;
}

export interface FactCard {
  id: string;
  title: string;
  body: string;
  icon: string;
  sort_order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
}

export interface YardSign {
  id: string;
  slogan: string;
  sort_order: number;
  custom_image_url: string | null;
}

export const defaultSettings: SiteSettings = {
  banner_enabled: 'true',
  banner_text:
    'URGENT: LWSD Draft Scenario Feedback Due Friday, December 18, 2026! Speak up now to protect Christa McAuliffe Elementary.',
  banner_cta_label: 'Email LWSD Now',
  feedback_url: 'https://www.lwsd.org/realignment',
  petition_url: 'https://c.org/cRHL4tbDtC',
  yardsign_pdf_url: '',
  recipient_emails: 'BoundaryCommittee@lwsd.org',
  scenarios_url: 'https://www.lwsd.org/realignment/december-2026-open-house-scenarios',
  faq_source_url: 'https://www.lwsd.org/realignment/realignment-faq',
};

export async function loadSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase.from('site_settings').select('key,value');
  if (error || !data) return defaultSettings;
  const map = Object.fromEntries(data.map((r) => [r.key, r.value])) as Record<string, string>;
  return { ...defaultSettings, ...map } as SiteSettings;
}

export async function loadTimeline(): Promise<TimelineItem[]> {
  const { data, error } = await supabase
    .from('timeline_items')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error || !data) return [];
  return data as TimelineItem[];
}

export async function loadFacts(): Promise<FactCard[]> {
  const { data, error } = await supabase
    .from('fact_cards')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error || !data) return [];
  return data as FactCard[];
}

export async function loadFaq(): Promise<FaqItem[]> {
  const { data, error } = await supabase
    .from('faq_items')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error || !data) return [];
  return data as FaqItem[];
}

export async function loadYardSigns(): Promise<YardSign[]> {
  const { data, error } = await supabase
    .from('yard_signs')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error || !data) return [];
  return data as YardSign[];
}

export async function saveSetting(key: string, value: string): Promise<void> {
  const { error } = await supabase
    .from('site_settings')
    .update({ value, updated_at: new Date().toISOString() })
    .eq('key', key);
  if (error) throw error;
}
