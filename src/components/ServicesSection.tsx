'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: '[✦]',
    name: 'Product Design',
    desc: 'End-to-end UX/UI design for digital products — from early discovery and wireframes to polished, production-ready interfaces.'
  },
  {
    icon: '{/}',
    name: 'Web Development',
    desc: 'Frontend development with React, Next.js, and modern CSS. Fast, accessible, and built to scale.'
  },
  {
    icon: '®',
    name: 'Brand Identity',
    desc: 'Visual identities that hold up — logos, type systems, colour palettes, and brand guidelines built for the long run.'
  },
  {
    icon: '◉',
    name: 'Design Systems',
    desc: 'Component libraries and token systems that make your team ship faster without breaking consistency.'
  }
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.services-reveal',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-ink px-8 py-[120px] sm:px-5 sm:py-20"
    >
      <div className="services-reveal mb-20 flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[2px] text-accent">03</span>
        <h2 className="text-[32px] font-bold leading-none tracking-[-2px] sm:text-[64px]">
          Services
        </h2>
        <div className="h-px flex-1 bg-[#1e1e1e]" />
      </div>

      <div className="services-reveal grid grid-cols-1 gap-px border border-[#1e1e1e] bg-[#1e1e1e] md:grid-cols-2">
        {SERVICES.map((service) => (
          <div
            key={service.name}
            className="bg-ink px-9 py-12 transition-colors hover:bg-[#0f0f0f]"
          >
            <div className="mb-6 font-mono text-2xl leading-none text-accent">
              {service.icon}
            </div>
            <h3 className="mb-4 text-xl font-semibold tracking-[-0.5px]">
              {service.name}
            </h3>
            <p className="text-[13px] leading-[1.8] text-mid">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
