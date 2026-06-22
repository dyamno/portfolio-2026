'use client';

const SOCIAL_LINKS = [
  { name: 'Behance', url: 'https://www.behance.net/khakha10' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/nghi%C3%AAm-minh-kha-2428021b8' }
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e1e] bg-ink px-8 py-12 sm:px-5">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="font-mono text-[13px] font-bold uppercase tracking-[2px] text-paper">
            Minh Kha®
          </div>
          <div className="mt-2 font-mono text-[10px] uppercase tracking-[2px] text-mid">
            © 2026 — All rights reserved
          </div>
        </div>
        <div className="flex gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] uppercase tracking-[3px] text-mid transition-colors hover:text-accent"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
