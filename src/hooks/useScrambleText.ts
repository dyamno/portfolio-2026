'use client';

import { useEffect, useRef } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&$*+=-/\\';

export function useScrambleText<T extends HTMLElement>(text: string) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let rafId: number | null = null;

    const scramble = () => {
      let output = '';
      for (let i = 0; i < text.length; i++) {
        if (i < frame) {
          output += text[i];
        } else if (text[i] === ' ') {
          output += ' ';
        } else {
          output += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      el.textContent = output;

      if (frame <= text.length) {
        frame += 1 / 2.2;
        rafId = requestAnimationFrame(scramble);
      } else {
        el.textContent = text;
      }
    };

    const onEnter = () => {
      if (rafId) cancelAnimationFrame(rafId);
      frame = 0;
      scramble();
    };
    const onLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.textContent = text;
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [text]);

  return ref;
}
