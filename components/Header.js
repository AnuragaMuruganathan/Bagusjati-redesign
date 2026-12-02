'use client';

import { useEffect, useState } from 'react';
import assets from '../lib/generated-assets.json';
import { navItems } from '../lib/content';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    function scrollToCurrentHash() {
      const hash = window.location.hash || '#main-content';
      document.querySelector(hash)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      setActive(hash);
    }

    if (window.location.hash) {
      document.fonts.ready.then(scrollToCurrentHash);
    } else {
      window.scrollTo(0, 0);
    }
    window.addEventListener('popstate', scrollToCurrentHash);

    const sections = [...navItems.map((item) => item.href), '#booking']
      .map((id) => document.querySelector(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    const footer = document.querySelector('.site-footer');
    const footerObserver = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.05 },
    );
    if (footer) footerObserver.observe(footer);

    return () => {
      window.history.scrollRestoration = previousRestoration;
      window.removeEventListener('popstate', scrollToCurrentHash);
      observer.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        document.querySelector('.menu-toggle')?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  function navigate(event, href) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setOpen(false);
    setActive(href);
    window.history.pushState(null, '', href);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelector(href)?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    });
  }

  return (
    <header className={`site-header${hidden ? ' is-hidden' : ''}`}>
      <div className="header-main">
        <a className="header-logo" href="#main-content" onClick={(event) => navigate(event, '#main-content')} aria-label="Bagus Jati home">
          <img
            src={`${assets.logo.base}-242.webp`}
            width="242"
            height="123"
            alt="Bagus Jati Health & Wellbeing Retreat"
            fetchPriority="high"
          />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? 'is-active' : ''}
              aria-current={active === item.href ? 'location' : undefined}
              onClick={(event) => navigate(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-reserve" href="#booking" onClick={(event) => navigate(event, '#booking')}>Reserve</a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <span className="menu-mark" aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={active === item.href ? 'is-active' : ''}
            aria-current={active === item.href ? 'location' : undefined}
            onClick={(event) => navigate(event, item.href)}
          >
            {item.label}
          </a>
        ))}
        <a href="#booking" onClick={(event) => navigate(event, '#booking')}>Reserve your stay</a>
      </nav>
    </header>
  );
}
