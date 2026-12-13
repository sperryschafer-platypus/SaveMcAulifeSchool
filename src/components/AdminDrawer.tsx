import { useEffect, useState } from 'react';
import { X, Plus, Trash2, Save, Check, Upload } from 'lucide-react';
import {
  supabase,
  saveSetting,
  type SiteSettings,
  type TimelineItem,
  type FactCard,
  type FaqItem,
  type YardSign,
} from '@/lib/supabase';

const inputCls =
  'w-full rounded-lg border border-navy-200 bg-white px-3 py-2 text-sm text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20';
const labelCls = 'mb-1 block text-xs font-bold uppercase tracking-wide text-navy-400';

function SaveRow({ onSave, saved }: { onSave: () => void; saved: boolean }) {
  return (
    <button
      onClick={onSave}
      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
        saved ? 'bg-green-100 text-green-800' : 'bg-navy text-white hover:bg-navy-600'
      }`}
    >
      {saved ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-navy-100 bg-[#F8FAFC] p-5">
      <h3 className="mb-4 font-display text-base font-extrabold text-navy">{title}</h3>
      {children}
    </div>
  );
}

export function AdminDrawer({
  open,
  onClose,
  settings,
  timeline,
  facts,
  faq,
  signs,
  onRefresh,
}: {
  open: boolean;
  onClose: () => void;
  settings: SiteSettings;
  timeline: TimelineItem[];
  facts: FactCard[];
  faq: FaqItem[];
  signs: YardSign[];
  onRefresh: () => void;
}) {
  const [form, setForm] = useState<SiteSettings>(settings);
  const [savedKeys, setSavedKeys] = useState<Set<string>>(new Set());
  const [error, setError] = useState('');
  const [tl, setTl] = useState(timeline);
  const [fc, setFc] = useState(facts);
  const [fq, setFq] = useState(faq);
  const [ys, setYs] = useState(signs);

  useEffect(() => setForm(settings), [settings]);
  useEffect(() => setTl(timeline), [timeline]);
  useEffect(() => setFc(facts), [facts]);
  useEffect(() => setFq(faq), [faq]);
  useEffect(() => setYs(signs), [signs]);
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const set = (key: keyof SiteSettings, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const saveSettingUi = async (key: keyof SiteSettings) => {
    setError('');
    try {
      await saveSetting(key, form[key]);
      setSavedKeys((s) => new Set(s).add(key));
    } catch {
      setError('Could not save. Are you still signed in?');
    }
  };

  const settingField = (key: keyof SiteSettings, label: string, multiline = false) => (
    <div key={key} className="flex items-end gap-2">
      <div className="flex-1">
        <label className={labelCls}>{label}</label>
        {multiline ? (
          <textarea
            rows={2}
            className={inputCls}
            value={form[key]}
            onChange={(e) => set(key, e.target.value)}
          />
        ) : (
          <input className={inputCls} value={form[key]} onChange={(e) => set(key, e.target.value)} />
        )}
      </div>
      <SaveRow onSave={() => saveSettingUi(key)} saved={savedKeys.has(key)} />
    </div>
  );

  const updateRow = async (table: string, id: string, patch: Record<string, unknown>) => {
    const { error } = await supabase.from(table).update(patch).eq('id', id);
    if (error) setError('Could not save changes.');
    else onRefresh();
  };

  const deleteRow = async (table: string, id: string) => {
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) setError('Could not delete item.');
    else onRefresh();
  };

  const insertRow = async (table: string, row: Record<string, unknown>) => {
    const { error } = await supabase.from(table).insert(row);
    if (error) setError('Could not add item.');
    else onRefresh();
  };

  const uploadImage = async (id: string, file: File) => {
    const ext = file.name.split('.').pop() ?? 'png';
    const path = `yard-signs/${id}.${ext}`;
    const { error } = await supabase.storage
      .from('yard-sign-images')
      .upload(path, file, { contentType: file.type, upsert: true });
    if (error) {
      setError('Image upload failed — the storage bucket must exist first.');
      return;
    }
    const { data } = supabase.storage.from('yard-sign-images').getPublicUrl(path);
    await updateRow('yard_signs', id, { custom_image_url: data.publicUrl });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-navy-900/50 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-navy-100 px-6 py-4">
          <h2 className="font-display text-xl font-black text-navy">Edit Site Content</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-md p-2 text-navy-400 hover:bg-navy-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6 pb-24">
          {error && <p className="rounded-lg bg-crimson-50 px-4 py-3 text-sm font-semibold text-crimson">{error}</p>}

          <Section title="Urgent Alert Banner">
            <div className="space-y-4">
              {settingField('banner_text', 'Banner text', true)}
              {settingField('banner_cta_label', 'Banner CTA label')}
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className={labelCls}>Banner visibility</label>
                  <select
                    className={inputCls}
                    value={form.banner_enabled}
                    onChange={(e) => set('banner_enabled', e.target.value)}
                  >
                    <option value="true">Shown</option>
                    <option value="false">Hidden</option>
                  </select>
                </div>
                <SaveRow onSave={() => saveSettingUi('banner_enabled')} saved={savedKeys.has('banner_enabled')} />
              </div>
            </div>
          </Section>

          <Section title="Links & Recipients">
            <div className="space-y-4">
              {settingField('feedback_url', 'Official LWSD Feedback URL')}
              {settingField('petition_url', 'Petition URL')}
              {settingField('yardsign_pdf_url', 'Yard Sign ZIP/PDF download URL')}
              {settingField('recipient_emails', 'Recipient emails (comma-separated)', true)}
            </div>
          </Section>

          <Section title={`Timeline Items (${tl.length})`}>
            <div className="space-y-4">
              {tl.map((item) => (
                <div key={item.id} className="rounded-lg border border-navy-100 bg-white p-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelCls}>Date label</label>
                      <input
                        className={inputCls}
                        value={item.date_label}
                        onChange={(e) => setTl(tl.map((t) => (t.id === item.id ? { ...t, date_label: e.target.value } : t)))}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Title</label>
                      <input
                        className={inputCls}
                        value={item.title}
                        onChange={(e) => setTl(tl.map((t) => (t.id === item.id ? { ...t, title: e.target.value } : t)))}
                      />
                    </div>
                  </div>
                  <div className="mt-2">
                    <label className={labelCls}>Description</label>
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={item.description}
                      onChange={(e) => setTl(tl.map((t) => (t.id === item.id ? { ...t, description: e.target.value } : t)))}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs font-semibold text-navy">
                      <input
                        type="checkbox"
                        checked={item.is_urgent}
                        onChange={(e) =>
                          updateRow('timeline_items', item.id, { is_urgent: e.target.checked }).then(() =>
                            setTl(tl.map((t) => (t.id === item.id ? { ...t, is_urgent: e.target.checked } : t))),
                          )
                        }
                      />
                      Urgent (highlight)
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          updateRow('timeline_items', item.id, {
                            date_label: item.date_label,
                            title: item.title,
                            description: item.description,
                          })
                        }
                        className="rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => deleteRow('timeline_items', item.id)}
                        aria-label="Delete"
                        className="rounded-lg bg-crimson-50 p-1.5 text-crimson hover:bg-crimson-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={() => insertRow('timeline_items', { date_label: 'TBD', title: 'New event', description: '', sort_order: tl.length + 1 })}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-crimson"
              >
                <Plus className="h-4 w-4" /> Add timeline item
              </button>
            </div>
          </Section>

          <Section title={`Key Fact Cards (${fc.length})`}>
            <div className="space-y-4">
              {fc.map((card) => (
                <div key={card.id} className="rounded-lg border border-navy-100 bg-white p-4">
                  <label className={labelCls}>Title</label>
                  <input
                    className={inputCls}
                    value={card.title}
                    onChange={(e) => setFc(fc.map((f) => (f.id === card.id ? { ...f, title: e.target.value } : f)))}
                  />
                  <div className="mt-2">
                    <label className={labelCls}>Body</label>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={card.body}
                      onChange={(e) => setFc(fc.map((f) => (f.id === card.id ? { ...f, body: e.target.value } : f)))}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-2">
                    <button
                      onClick={() => updateRow('fact_cards', card.id, { title: card.title, body: card.body })}
                      className="rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => deleteRow('fact_cards', card.id)}
                      aria-label="Delete"
                      className="rounded-lg bg-crimson-50 p-1.5 text-crimson hover:bg-crimson-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                onClick={() => insertRow('fact_cards', { title: 'New fact', body: '', sort_order: fc.length + 1 })}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-crimson"
              >
                <Plus className="h-4 w-4" /> Add fact card
              </button>
            </div>
          </Section>

          <Section title={`FAQ Items (${fq.length})`}>
            <div className="space-y-4">
              {fq.map((item) => (
                <div key={item.id} className="rounded-lg border border-navy-100 bg-white p-4">
                  <label className={labelCls}>Question</label>
                  <input
                    className={inputCls}
                    value={item.question}
                    onChange={(e) => setFq(fq.map((f) => (f.id === item.id ? { ...f, question: e.target.value } : f)))}
                  />
                  <div className="mt-2">
                    <label className={labelCls}>Answer</label>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={item.answer}
                      onChange={(e) => setFq(fq.map((f) => (f.id === item.id ? { ...f, answer: e.target.value } : f)))}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-2">
                    <button
                      onClick={() => updateRow('faq_items', item.id, { question: item.question, answer: item.answer })}
                      className="rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => deleteRow('faq_items', item.id)}
                      aria-label="Delete"
                      className="rounded-lg bg-crimson-50 p-1.5 text-crimson hover:bg-crimson-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                onClick={() => insertRow('faq_items', { question: 'New question', answer: '', sort_order: fq.length + 1 })}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-crimson"
              >
                <Plus className="h-4 w-4" /> Add FAQ item
              </button>
            </div>
          </Section>

          <Section title={`Yard Sign Slogans (${ys.length})`}>
            <div className="space-y-4">
              {ys.map((sign) => (
                <div key={sign.id} className="rounded-lg border border-navy-100 bg-white p-4">
                  <label className={labelCls}>Slogan</label>
                  <input
                    className={inputCls}
                    value={sign.slogan}
                    onChange={(e) => setYs(ys.map((y) => (y.id === sign.id ? { ...y, slogan: e.target.value } : y)))}
                  />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-navy hover:text-crimson">
                      <Upload className="h-3.5 w-3.5" />
                      {sign.custom_image_url ? 'Replace image' : 'Upload PNG'}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void uploadImage(sign.id, file);
                        }}
                      />
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateRow('yard_signs', sign.id, { slogan: sign.slogan })}
                        className="rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => deleteRow('yard_signs', sign.id)}
                        aria-label="Delete"
                        className="rounded-lg bg-crimson-50 p-1.5 text-crimson hover:bg-crimson-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  {sign.custom_image_url && (
                    <p className="mt-2 truncate text-xs text-navy-400">Custom image: {sign.custom_image_url}</p>
                  )}
                </div>
              ))}
              <button
                onClick={() => insertRow('yard_signs', { slogan: 'New slogan', sort_order: ys.length + 1 })}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-crimson"
              >
                <Plus className="h-4 w-4" /> Add slogan
              </button>
            </div>
          </Section>
        </div>

        <div className="flex items-center justify-between border-t border-navy-100 bg-white px-6 py-4">
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              onClose();
              onRefresh();
            }}
            className="text-sm font-semibold text-navy-400 hover:text-crimson"
          >
            Sign out
          </button>
          <button
            onClick={onClose}
            className="rounded-lg bg-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
