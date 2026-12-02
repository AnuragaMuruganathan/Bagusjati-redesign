'use client';

import { useEffect } from 'react';

export default function LayoutMetrics() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector('.header-main');
    const footer = document.querySelector('.site-footer');
    const update = () => {
      if (header) root.style.setProperty('--header-h', `${header.getBoundingClientRect().height}px`);
      if (footer) root.style.setProperty('--footer-actual', `${footer.getBoundingClientRect().height}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    if (header) observer.observe(header);
    if (footer) observer.observe(footer);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return null;
}
