'use client';

const ITEMS = [
  'UI Design', 'Web Development', 'Brand Identity', 'Motion Design',
  'UX Research', 'Design Systems', 'Creative Direction'
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="relative z-[5] overflow-hidden border-y border-[#1e1e1e] bg-ink py-3.5">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex-shrink-0 whitespace-nowrap px-10 font-mono text-[11px] uppercase tracking-[4px] text-mid"
          >
            {item}
            <span className="mx-2 text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
