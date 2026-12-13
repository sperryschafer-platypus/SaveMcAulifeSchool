import type { TimelineItem } from './supabase';

function icsDate(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export function makeIcsUrl(item: TimelineItem): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Save McAuliffe Elementary//LWSD Realignment//EN',
    'BEGIN:VEVENT',
    `UID:${item.id}@savemcauliffe.org`,
    `DTSTAMP:${icsDate(new Date())}`,
    item.start_at ? `DTSTART:${icsDate(new Date(item.start_at))}` : '',
    item.end_at ? `DTEND:${icsDate(new Date(item.end_at))}` : '',
    `SUMMARY:${item.date_label} — ${item.title}`,
    `DESCRIPTION:${item.description.replace(/\n/g, ' ')}`,
    item.location ? `LOCATION:${item.location}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean);

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  return URL.createObjectURL(blob);
}

export function downloadIcs(item: TimelineItem): void {
  const url = makeIcsUrl(item);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lwsd-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
