'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Motion() {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = gsap.timeline({ defaults: { ease: 'power3.out' } });
      hero
        .from('[data-hero-media]', { scale: 1.025, duration: 1.4, force3D: true })
        .from('[data-hero-line]', { yPercent: 110, duration: 0.85, stagger: 0.1 }, 0.12)
        .from('[data-hero-after]', { y: 18, opacity: 0, duration: 0.65, stagger: 0.08 }, 0.48);

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(element, {
          y: 24,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });
    return () => media.revert();
  });

  return null;
}
