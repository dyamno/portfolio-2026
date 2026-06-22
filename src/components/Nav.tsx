'use client';

import { useScrambleText } from '@/hooks/useScrambleText';

const NAV_ITEMS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' }
];

function NavLink({ href, label }: { href: string; label: string }) {
  const ref = useScrambleText<HTMLAnchorElement>(label);
  return (
    <a
      ref={ref}
      href={href}
      className="inline-block min-w-fit font-mono text-[11px] uppercase tracking-[3px] text-paper transition-colors hover:text-accent"
    >
      {label}
    </a>
  );
}

export default function Nav() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-[100] mix-blend-difference flex items-center justify-between px-8 py-5 sm:px-5 sm:py-4">
      <a
        href="#"
        className="font-mono text-[13px] font-bold uppercase tracking-[2px] text-paper"
      >
        Minh Kha®
      </a>
      <ul className="hidden gap-8 md:flex">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <NavLink href={item.href} label={item.label} />
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2 font-mono text-[11px] tracking-[2px] text-mid">
        <div className="status-dot h-1.5 w-1.5 rounded-full bg-[#3ddc84]" />
        Available for work
      </div>
    </nav>
  );
}
