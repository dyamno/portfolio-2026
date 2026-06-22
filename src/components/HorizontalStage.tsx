'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './HeroSection';
import WorkPanel, { WORK_ITEMS } from './WorkPanel';

gsap.registerPlugin(ScrollTrigger);

const PANEL_LABELS = [
  'INTRO',
  'PROJECT 01',
  'PROJECT 02',
  'PROJECT 03'
];

export default function HorizontalStage({ ready }: { ready: boolean }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);
  const progressWrapRef = useRef<HTMLDivElement>(null);

  // Reveal the hero content once the preloader curtain has lifted.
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

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    const progressFill = progressFillRef.current;
    const progressLabel = progressLabelRef.current;
    const progressWrap = progressWrapRef.current;
    if (!outer || !track || !progressFill || !progressLabel || !progressWrap) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      const getMaxTranslate = () => track.scrollWidth - window.innerWidth;
      const totalPanels = PANEL_LABELS.length;

      const tween = gsap.to(track, {
        x: () => -getMaxTranslate(),
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: outer,
          start: 'top top',
          end: () => `+=${getMaxTranslate()}`,
          scrub: 0.05,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (totalPanels - 1),
            duration: { min: 0.3, max: 0.6 },
            delay: 0.05,
            ease: 'power2.inOut'
          },
          onUpdate: (self) => {
            progressFill.style.width = `${self.progress * 100}%`;
            const idx = Math.min(
              PANEL_LABELS.length - 1,
              Math.round(self.progress * (PANEL_LABELS.length - 1))
            );
            progressLabel.textContent = PANEL_LABELS[idx];
            progressWrap.style.opacity = self.progress > 0 && self.progress < 1 ? '1' : self.isActive ? '1' : '0';
          },
          onToggle: (self) => {
            progressWrap.style.opacity = self.isActive ? '1' : '0';
          }
        }
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <div
        ref={progressWrapRef}
        className="pointer-events-none fixed bottom-7 left-8 right-8 z-[90] flex items-center gap-3.5 opacity-0 transition-opacity duration-300 mix-blend-difference"
      >
        <span
          ref={progressLabelRef}
          className="whitespace-nowrap font-mono text-[10px] tracking-[2px] text-mid"
        >
          INTRO
        </span>
        <div className="relative h-px flex-1 bg-[#2a2a2a]">
          <div
            ref={progressFillRef}
            className="absolute left-0 top-0 h-full bg-accent"
            style={{ width: '0%' }}
          />
        </div>
        <span className="whitespace-nowrap font-mono text-[10px] tracking-[2px] text-mid">
          SCROLL TO EXPLORE
        </span>
      </div>

      <div id="work" ref={outerRef} className="relative md:h-screen md:overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-full flex-col md:h-screen md:w-max md:flex-row"
        >
          <HeroSection />
          {WORK_ITEMS.map((item) => (
            <WorkPanel key={item.index} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}
