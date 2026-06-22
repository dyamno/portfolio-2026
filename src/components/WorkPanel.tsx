'use client';

import { useState } from 'react';

export interface WorkItem {
  index: string;
  tag: string;
  title: string;
  desc: string;
  year: string;
  role: string;
  stack: string;
  link?: string;
  bgImage?: string;
}

export const WORK_ITEMS: WorkItem[] = [
  {
    index: '001',
    tag: 'Product Design',
    title: 'Beats — Landingpage',
    desc: 'A clean and modern landing page for Beats, built with a focus on visual impact and smooth user experience.',
    year: '2022',
    role: 'FE, UX/UI Designer',
    stack: 'Figma, HTML',
    link: 'https://dyamno.github.io/landingpage/',
    bgImage: '/beats.png'
  },
  {
    index: '002',
    tag: 'Brand Identity',
    title: 'Apple — Landingpage',
    desc: 'A sleek and minimal landing page for Apple, capturing the brand essence with clean visuals and smooth interactions.',
    year: '2024',
    role: 'FE, UX/UI Designer',
    stack: 'Figma, React',
    link: 'https://apple-landing-page-gamma.vercel.app/'
  },
  {
    index: '003',
    tag: 'Case Study',
    title: 'Case Study — Banking App',
    desc: 'A comprehensive case study on redesigning a banking app, focusing on improving user experience and streamlining financial transactions.',
    year: '2024',
    role: 'UX/UI Designer',
    stack: 'Figma, Adobe Photoshop',
    link: 'https://www.behance.net/gallery/204260581/Case-Study-App-Banking-For-Young-People'
  }
];

export default function WorkPanel({ item }: { item: WorkItem }) {
  const [titleHovered, setTitleHovered] = useState(false);

  return (
    <div className="work-panel relative flex h-screen w-screen flex-shrink-0 items-center overflow-hidden border-l border-[#1e1e1e] box-border px-8 sm:px-20">
      {item.bgImage && (
        <div
          className={`absolute inset-0 bg-cover bg-center opacity-30 transition-all duration-500 ${titleHovered ? 'blur-sm opacity-10' : ''}`}
          style={{ backgroundImage: `url(${item.bgImage})` }}
        />
      )}
      <div className="grid relative z-[1] mx-auto max-w-[1400px] w-full grid-cols-1 items-center gap-8 md:grid-cols-[0.9fr_1.4fr] md:gap-16">
        <div
          className={`font-mono text-[64px] font-bold leading-none tracking-[-4px] text-transparent sm:text-[160px] transition-all duration-500 ${titleHovered ? 'blur-sm opacity-30' : ''}`}
          style={{ WebkitTextStroke: '1px #2a2a2a' }}
        >
          {item.index}
        </div>
        <div>
          <div className={`transition-all duration-500 ${titleHovered ? 'blur-sm' : ''}`}>
            <div className="mb-[18px] font-mono text-[11px] uppercase tracking-[3px] text-accent">
              {item.tag}
            </div>
            <p className="mb-6 max-w-[460px] text-sm leading-[1.7] text-mid">
              {item.desc}
            </p>
            <div className="flex gap-8">
              <div className="font-mono text-[10px] uppercase tracking-[2px] text-mid">
                Year
                <b className="mt-1 block font-display text-[13px] font-normal not-italic tracking-[0.5px] text-paper">
                  {item.year}
                </b>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[2px] text-mid">
                Role
                <b className="mt-1 block font-display text-[13px] font-normal not-italic tracking-[0.5px] text-paper">
                  {item.role}
                </b>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[2px] text-mid">
                Stack
                <b className="mt-1 block font-display text-[13px] font-normal not-italic tracking-[0.5px] text-paper">
                  {item.stack}
                </b>
              </div>
            </div>
          </div>
          <h3
            className="mb-6 text-[32px] font-semibold leading-[1.05] tracking-[-1.5px] sm:text-[60px] relative z-[2]"
            onMouseEnter={() => setTitleHovered(true)}
            onMouseLeave={() => setTitleHovered(false)}
          >
            {item.link ? (
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="border-b-2 border-transparent transition-colors hover:border-accent hover:text-accent">
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h3>
        </div>
      </div>
    </div>
  );
}
