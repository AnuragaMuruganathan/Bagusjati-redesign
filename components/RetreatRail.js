'use client';

import { useEffect, useRef, useState } from 'react';
import assets from '../lib/generated-assets.json';
import { retreats } from '../lib/content';
import Picture from './Picture';

export default function RetreatRail() {
  const rail = useRef(null);
  const animations = useRef([]);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);

  function updateControls() {
    const element = rail.current;
    if (!element) return;
    setCanPrevious(element.scrollLeft > 5);
    setCanNext(element.scrollLeft + element.clientWidth < element.scrollWidth - 5);
  }

  function stopMotion() {
    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];
  }

  useEffect(() => {
    updateControls();
    const observer = new ResizeObserver(updateControls);
    if (rail.current) observer.observe(rail.current);
    return () => {
      observer.disconnect();
      stopMotion();
    };
  }, []);

  function move(direction) {
    const element = rail.current;
    if (!element) return;
    const cards = [...element.querySelectorAll('.retreat-card')];
    const card = cards[0];
    const distance = card ? card.getBoundingClientRect().width + 5 : element.clientWidth * 0.8;
    const currentIndex = Math.round(element.scrollLeft / distance);
    const nextIndex = Math.max(0, Math.min(cards.length - 1, currentIndex + direction));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    stopMotion();
    element.scrollTo({
      left: nextIndex * distance,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });

    if (nextIndex === currentIndex) return;
    const incoming = cards[nextIndex];
    const offset = reduceMotion ? 0 : direction * 24;
    const animation = incoming.animate(
      [
        { transform: `translateX(${offset}px)`, opacity: reduceMotion ? 0.9 : 0.72 },
        { transform: 'translateX(0px)', opacity: 1 },
      ],
      {
        duration: reduceMotion ? 140 : 240,
        easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
        fill: 'both',
      },
    );
    animations.current.push(animation);
    animation.onfinish = () => {
      animation.cancel();
      animations.current = animations.current.filter((item) => item !== animation);
    };
  }

  function handleKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  }

  return (
    <div className="retreat-explorer">
      <div className="rail-controls">
        <button type="button" onClick={() => move(-1)} aria-controls="retreat-rail" disabled={!canPrevious}>Previous</button>
        <button type="button" onClick={() => move(1)} aria-controls="retreat-rail" disabled={!canNext}>Next</button>
      </div>
      <div
        className="retreat-rail"
        id="retreat-rail"
        ref={rail}
        tabIndex={0}
        aria-label="Wellness retreat packages"
        onScroll={updateControls}
        onKeyDown={handleKeyDown}
        onPointerDown={stopMotion}
        onWheel={stopMotion}
      >
        {retreats.map((retreat) => (
          <article className="retreat-card" key={retreat.name}>
            <div className="retreat-photo">
              <Picture asset={assets[retreat.asset]} alt={retreat.alt} sizes="(max-width: 700px) 82vw, 360px" />
            </div>
            <div className="retreat-copy">
              <h3>{retreat.name}</h3>
              <p>{retreat.copy}</p>
              <a className="text-link" href="#booking" aria-label={`Enquire about ${retreat.name}`}>Plan this retreat</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
