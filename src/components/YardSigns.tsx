import { Printer } from 'lucide-react';
import type { YardSign } from '@/lib/supabase';

const REFERENCE_LINES: Record<string, string[]> = {
  "Don't Close a Full School to Fill an Empty One": [
    "Don't Close a Full",
    'School to Fill an',
    'Empty One',
  ],
  'Local Kids Belong in Local Classrooms, Not on Cross-City Buses': [
    'Local Kids Belong in Local',
    'Classrooms, Not on Cross-',
    'City Buses',
  ],
  "Buildings Age, Communities Endure, Don't Cash In Our Kids": [
    'Buildings Age,',
    'Communities Endure,',
    "Don't Cash In Our Kids",
  ],
  'No Highway Busing! Save McAuliffe!': ['No Highway Busing!', 'Save McAuliffe!'],
  '130% Full Is Not a Plan Save McAuliffe!': ['130% Full Is Not a Plan', 'Save McAuliffe!'],
};

function getSloganLines(slogan: string): string[] {
  const normalized = slogan.replace(/\s+—\s+/g, ' ').replace(/\s+/g, ' ').trim();
  const referenceLines = REFERENCE_LINES[normalized];
  if (referenceLines) return referenceLines;

  const parts = slogan.split(/\s+—\s+/).map((part) => part.trim()).filter(Boolean);
  return parts.length > 1 ? parts : [normalized];
}

function getMainClass(lines: string[]): string {
  if (lines.length === 2) return 'yard-sign-main--two';
  if (Math.max(...lines.map((line) => line.length)) > 24) return 'yard-sign-main--dense';
  return '';
}

function SignArtwork({ sign }: { sign: YardSign }) {
  const lines = getSloganLines(sign.slogan);
  const mainClass = getMainClass(lines);

  return (
    <div className="yard-sign-art w-full overflow-hidden rounded-lg">
      <div className="yard-sign-frame">
        <p className="yard-sign-header">Save Christa McAuliffe Elementary School</p>
        <p className={`yard-sign-main ${mainClass}`}>
          {lines.map((line) => (
            <span className="yard-sign-main-line" key={line}>
              {line}
            </span>
          ))}
        </p>
        <p className="yard-sign-footer">Keep Our Neighborhood School Open</p>
      </div>
    </div>
  );
}

function SignPreview({ sign }: { sign: YardSign }) {
  if (sign.custom_image_url) {
    return (
      <img
        src={sign.custom_image_url}
        alt={sign.slogan}
        className="aspect-[3/2] w-full rounded-lg object-cover"
      />
    );
  }
  return <SignArtwork sign={sign} />;
}

function PrintableView({ sign }: { sign: YardSign }) {
  return (
    <div className="print-area h-full w-full">
      <SignArtwork sign={sign} />
    </div>
  );
}

function openPrintView(sign: YardSign) {
  const win = window.open('', '_blank', 'width=1200,height=800');
  if (!win) return;
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  if (sign.custom_image_url) {
    win.document.write(`<!DOCTYPE html><html><head><title>${esc(sign.slogan)} — Print</title>
      <style>html,body{margin:0;height:100%;display:flex;align-items:center;justify-content:center;background:#14277c}
      img{max-width:100%;max-height:100vh;object-fit:contain}
      @page{size:landscape;margin:0}@media print{body{background:#fff}}</style></head>
      <body><img src="${esc(sign.custom_image_url)}" onload="window.print()" alt="yard sign"/></body></html>`);
    win.document.close();
    return;
  }

  const lines = getSloganLines(sign.slogan);
  const mainClass = getMainClass(lines);
  const sloganMarkup = lines
    .map((line) => `<span class="yard-sign-main-line">${esc(line)}</span>`)
    .join('');
  const mainClassName = mainClass ? ` ${mainClass}` : '';

  win.document.write(`<!DOCTYPE html><html><head><title>${esc(sign.slogan)} — Print</title>
    <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400&family=Roboto+Condensed:wght@700;900&display=swap" rel="stylesheet">
    <style>
      html,body{margin:0;height:100%;background:#14277c}
      .yard-sign-art{height:100vh;box-sizing:border-box;background:#14277c;padding:3.25vh 1.7vw;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .yard-sign-frame{height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:space-between;
        border:0.7vmin solid #d9a900;padding:4.2vh 5.5vw 3.6vh;text-align:center}
      .yard-sign-header,.yard-sign-footer{color:#fff;font-family:'Libre Baskerville',Georgia,serif;font-weight:400;line-height:1.15;white-space:nowrap}
      .yard-sign-header{font-size:6.2vmin}
      .yard-sign-main{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;color:#fff;
        font-family:'Roboto Condensed',Impact,sans-serif;font-size:12.8vmin;font-weight:900;letter-spacing:-0.025em;line-height:1.22}
      .yard-sign-main--two{font-size:15.5vmin;line-height:1.12}
      .yard-sign-main--dense{font-size:10.4vmin;line-height:1.28}
      .yard-sign-main-line{display:block;max-width:100%;white-space:nowrap}
      .yard-sign-footer{font-size:6vmin}
      @page{size:landscape;margin:0}
      @media print{body{background:#fff}}
    </style></head>
    <body><div class="yard-sign-art"><div class="yard-sign-frame">
      <p class="yard-sign-header">Save Christa McAuliffe Elementary School</p>
      <p class="yard-sign-main${mainClassName}">${sloganMarkup}</p>
      <p class="yard-sign-footer">Keep Our Neighborhood School Open</p>
    </div></div>
    <script>window.onload=function(){setTimeout(function(){window.print()},600)}</script>
    </body></html>`);
  win.document.close();
}

export function YardSigns({ signs }: { signs: YardSign[] }) {
  return (
    <section id="yard-signs" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-crimson">Yard Signs</p>
        <h2 className="mt-2 font-display text-3xl font-black leading-tight text-navy sm:text-4xl">
          Put the Message on Every Street
        </h2>
        <p className="mt-3 text-base leading-relaxed text-navy-400">
          Free to print — formatted for standard 18&quot;x24&quot; yard signs or full-page window posters. Pick a
          slogan, hit print, and post it where the School Board can't miss it.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {signs.map((sign) => (
          <div
            key={sign.id}
            className="group overflow-hidden rounded-2xl border border-navy-100 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <SignPreview sign={sign} />
            <button
              onClick={() => openPrintView(sign)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
            >
              <Printer className="h-4 w-4" />
              Print Full-Page Sign
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export { PrintableView };
