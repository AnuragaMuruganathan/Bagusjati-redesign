'use client';

import { useRef, useState } from 'react';
import assets from '../lib/generated-assets.json';
import { villas } from '../lib/content';
import Picture from './Picture';

export default function VillaShowcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const villa = villas[active];

  function handleKeyDown(event, index) {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = villas.length - 1;
    else if (['ArrowRight', 'ArrowDown'].includes(event.key)) next = (index + 1) % villas.length;
    else next = (index - 1 + villas.length) % villas.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="villa-showcase">
      <div className="villa-tabs" role="tablist" aria-label="Choose a villa">
        {villas.map((item, index) => (
          <button
            key={item.name}
            ref={(element) => { tabs.current[index] = element; }}
            type="button"
            role="tab"
            id={`villa-tab-${index}`}
            aria-selected={active === index}
            aria-controls="villa-panel"
            tabIndex={active === index ? 0 : -1}
            className={active === index ? 'is-active' : ''}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {item.shortName}
          </button>
        ))}
      </div>
      <div className="villa-visual">
        {villas.map((item, index) => (
          <div
            key={item.name}
            className={`villa-slide${active === index ? ' is-active' : ''}`}
            aria-hidden={active !== index}
          >
            <Picture
              asset={assets[item.asset]}
              alt={active === index ? item.alt : ''}
              sizes="(max-width: 800px) 100vw, 48vw"
            />
          </div>
        ))}
      </div>
      <div
        className="villa-details"
        id="villa-panel"
        role="tabpanel"
        aria-labelledby={`villa-tab-${active}`}
      >
        <h3>{villa.name}</h3>
        <p>{villa.detail}</p>
        <dl>
          <div><dt>Villa size</dt><dd>{villa.size}</dd></div>
          <div><dt>Bed</dt><dd>{villa.bed}</dd></div>
          <div><dt>View</dt><dd>{villa.view}</dd></div>
        </dl>
        <a className="text-link" href="#booking">Reserve this villa</a>
      </div>
    </div>
  );
}
