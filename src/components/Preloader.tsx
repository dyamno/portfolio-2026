'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const blink = gsap.to(recRef.current, {
      opacity: 0.2,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'none'
    });

    let count = 0;
    const interval = setInterval(() => {
      count += Math.floor(Math.random() * 5) + 1;
      if (count >= 100) count = 100;
      setPct(count);

      if (count >= 100) {
        clearInterval(interval);
        blink.kill();
        gsap.to(preloaderRef.current, {
          opacity: 0,
          duration: 0.5,
          delay: 0.35,
          onComplete: () => {
            setHidden(true);
            gsap.to(curtainRef.current, {
              yPercent: -100,
              duration: 0.9,
              ease: 'power4.inOut',
              onComplete: onDone
            });
          }
        });
      }
    }, 26);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div
        ref={preloaderRef}
        className="fixed inset-0 z-[1000] flex flex-col items-center justify-center gap-7 overflow-hidden bg-ink"
        style={{ display: hidden ? 'none' : 'flex' }}
      >
        <div className="noise-layer z-[1]" />
        <div className="scanlines z-[2]" />
        <span className="pre-corner absolute left-6 top-6 z-[3] font-mono text-[9px] tracking-[2px] text-[#333]">
          SYS://INIT
        </span>
        <span
          ref={recRef}
          className="absolute bottom-6 right-6 z-[3] font-mono text-[9px] tracking-[2px] text-[#333]"
        >
          REC ●
        </span>

        <div className="relative z-[3] text-center">
          <div
            className="pre-word font-mono text-[36px] font-bold uppercase leading-none tracking-[-2px] text-paper sm:text-[80px]"
            data-text="LOADING"
          >
            LOADING
          </div>
          <div className="mt-[18px] font-mono text-[10px] uppercase tracking-[5px] text-mid">
            Assembling Portfolio — Please Wait
          </div>
        </div>

        <div className="relative z-[3] mt-9 flex items-center gap-3.5">
          <div className="relative h-px w-[220px] overflow-hidden bg-[#222]">
            <div
              className="h-full bg-accent transition-[width] duration-100 ease-linear"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="min-w-[36px] font-mono text-xs text-mid">
            {String(pct).padStart(2, '0')}%
          </div>
        </div>
      </div>

      <div
        ref={curtainRef}
        className="pointer-events-none fixed inset-0 z-[999] bg-ink"
      />
    </>
  );
}
