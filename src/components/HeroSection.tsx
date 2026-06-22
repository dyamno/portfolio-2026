'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

const KEYWORDS = [
  'design', 'craft', 'precision', 'product', 'frontend', 'motion',
  'systems', 'brand', 'interaction', 'detail', 'typography', 'code',
  'minimal', 'vision', 'ux', 'react', 'creative', 'structure'
];

const POSITIONS = [
  { top: '12%', left: '8%' }, { top: '8%', left: '50%' }, { top: '14%', left: '86%' },
  { top: '30%', left: '4%' }, { top: '28%', left: '94%' },
  { top: '50%', left: '6%' }, { top: '50%', left: '92%' },
  { top: '70%', left: '4%' }, { top: '72%', left: '94%' },
  { top: '86%', left: '10%' }, { top: '90%', left: '50%' }, { top: '86%', left: '84%' },
  { top: '38%', left: '18%' }, { top: '38%', left: '80%' },
  { top: '62%', left: '18%' }, { top: '62%', left: '80%' },
  { top: '20%', left: '34%' }, { top: '20%', left: '64%' }
];

const HeroSection = ({ ready = false }: { ready?: boolean }) => {
  useEffect(() => {
    if (!ready) return;

    const tl = gsap.timeline();
    const letters = gsap.utils.toArray<HTMLElement>('.hero-letter');

    tl.to('#hero-reveal', {
      opacity: 1,
      y: 0,
      duration: 0.01
    })
    .to(letters, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.07,
      ease: 'power3.out'
    })
    .to('.hero-dot', {
      opacity: 1,
      duration: 0.01
    })
    .to('.hero-dot', {
      opacity: 0,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }, [ready]);

  return (
    <div className="hero-panel relative flex h-screen w-screen flex-shrink-0 flex-col items-center justify-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        {POSITIONS.map((pos, i) => {
          if (i >= KEYWORDS.length) return null;
          return (
            <span
              key={KEYWORDS[i]}
              className="hero-keyword"
              style={{
                top: pos.top,
                left: pos.left,
                animationDelay: `${i * 0.4}s`
              }}
            >
              {KEYWORDS[i]}
            </span>
          );
        })}
      </div>

      <div
        id="hero-reveal"
        className="reveal-init relative z-[2] flex flex-col items-center gap-[22px] text-center"
      >
        <p className="max-w-[320px] font-mono text-[11px] uppercase tracking-[3px] leading-[1.6] text-mid">
          Designer &amp; Developer crafting work shaped by precision, balancing
          form with function.
        </p>
        <h1 className="text-[64px] font-bold uppercase leading-[0.9] tracking-[-5px] sm:text-[120px] lg:text-[200px]">
          <span className="hero-letters">
            {'MINHKHA'.split('').map((letter, i) => (
              <span key={i} className="hero-letter relative inline-block translate-y-[120%] opacity-0">
                {letter}
              </span>
            ))}
          </span>
          <span className="hero-dot text-accent opacity-0">.</span>
        </h1>
        <p className="max-w-[360px] font-mono text-[11px] uppercase tracking-[3px] leading-[1.6] text-mid">
          Based in Ho Chi Minh City — building digital experiences worth
          staying for.
        </p>
      </div>

      <div className="absolute bottom-12 left-1/2 z-[2] flex -translate-x-1/2 items-center gap-2.5 font-mono text-[10px] uppercase tracking-[3px] text-mid">
        Scroll to explore work
        <span className="arrow-loop inline-flex gap-1">
          <span>→</span>
          <span>→</span>
          <span>→</span>
        </span>
      </div>
    </div>
  );
};

export default HeroSection;
