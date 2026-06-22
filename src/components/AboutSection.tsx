'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  'UI / UX Design',
  'Figma & Design Tools',
  'React / Next.js',
  'Motion Design',
  'Brand Identity',
  'Copywriting',
  'TypeScript / Node'
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-target').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-paper px-8 py-[120px] text-ink sm:px-5 sm:py-20"
    >
      <div className="reveal-target mb-20 flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[2px] text-accent">02</span>
        <h2 className="text-[32px] font-bold leading-none tracking-[-2px] sm:text-[64px]">
          About
        </h2>
        <div className="h-px flex-1 bg-[#d0d0cc]" />
      </div>

      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-20">
        <div className="reveal-target">
          <p className="mb-12 text-2xl font-semibold leading-[1.15] tracking-[-1.5px] sm:text-[42px]">
            A fresh graduate with
            <br />
            a passion for <em className="font-light not-italic italic text-mid">clean design</em>
            <br />
            &amp; functional code.
          </p>
          <p className="mb-12 max-w-[420px] text-[15px] leading-[1.8] text-[#555]">
            Recently graduated with a degree in Information Technology, I
            focus on product design and frontend development. I love
            turning ideas into polished interfaces that people actually
            enjoy using.
            <br />
            <br />
            Currently based in Ho Chi Minh City. Open to remote
            collaborations worldwide.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[3px] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Let&apos;s work together →
          </a>
        </div>

        <div className="reveal-target">
          <div className="flex flex-wrap gap-3">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#d0d0cc] px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-ink"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
