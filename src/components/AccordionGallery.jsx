import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './AccordionGallery.css';

export default function AccordionGallery({
  items = [], defaultIndex = 2, accentColor = '#d2f36b', overlayColor = '#080a08',
  textColor = '#ffffff', height = 460, gap = 10, radius = 16, expandRatio = 0.52,
  orientation = 'horizontal', duration = 0.6, ease = 'power3.out', parallax = 0.5,
  tilt = 8, stagger = 0.06, trigger = 'hover', showLabels = true, grayscale = true,
  className = '',
}) {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const overlayRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const timelineRef = useRef(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);
  const vertical = orientation === 'vertical';
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)));

  const applyLayout = useCallback((animate = true) => {
    if (!count) return;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
    const grow = count > 1 ? (ratio * (count - 1)) / (1 - ratio) : 1;
    const dur = animate && !reduceMotion ? duration : 0;
    timelineRef.current?.kill();
    const timeline = gsap.timeline();

    panelRefs.current.forEach((panel, i) => {
      if (!panel) return;
      const isActive = i === active;
      const rotation = isActive ? 0 : i < active ? tilt : -tilt;
      timeline.to(panel, {
        flexGrow: isActive ? grow : 1,
        ...(vertical ? { rotateX: -rotation } : { rotateY: rotation }),
        duration: dur, ease,
      }, 0);

      const media = mediaRefs.current[i];
      if (media) {
        const drift = Math.max(-1.5, Math.min(1.5, active - i));
        const shift = drift * parallax * mediaSizeRef.current * 0.06;
        timeline.to(media, {
          xPercent: -50, yPercent: -50,
          x: vertical ? 0 : isActive ? 0 : shift,
          y: vertical ? (isActive ? 0 : shift) : 0,
          '--ag-gray': grayscale && !isActive ? 1 : 0,
          duration: dur, ease,
        }, 0);
      }

      const overlay = overlayRefs.current[i];
      if (overlay) timeline.to(overlay, { opacity: isActive ? 0.08 : 0.42, duration: dur, ease }, 0);
      const bar = barRefs.current[i];
      const text = textRefs.current[i];
      if (showLabels && bar && text) {
        if (isActive) timeline.to([bar, text], { opacity: 1, x: 0, duration: dur, ease, stagger: reduceMotion ? 0 : stagger }, 0);
        else timeline.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease }, 0);
      }
    });
    timelineRef.current = timeline;
  }, [active, count, duration, ease, expandRatio, grayscale, parallax, showLabels, stagger, tilt, vertical]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return undefined;
    const measure = () => {
      const rect = element.getBoundingClientRect();
      const available = Math.max((vertical ? rect.height : rect.width) - gap * (count - 1), 120);
      mediaSizeRef.current = Math.max(140, available * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
      element.style.setProperty('--ag-media-size', `${mediaSizeRef.current}px`);
      applyLayout(!firstRunRef.current);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [applyLayout, count, expandRatio, gap, vertical]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(() => () => timelineRef.current?.kill(), []);

  const handleKeyDown = (index, event) => {
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count;
    if (next !== null) {
      event.preventDefault();
      setActive(next);
      panelRefs.current[next]?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--ag-accent': accentColor, '--ag-overlay': overlayColor, '--ag-text': textColor, '--ag-gap': `${gap}px`, '--ag-radius': `${radius}px`, height: `${height}px` }}
      role="group"
      aria-label="Photography gallery"
    >
      {items.map((item, index) => {
        const isActive = index === active;
        return (
          <button
            key={item.image}
            ref={element => { panelRefs.current[index] = element; }}
            className={`ag-panel${isActive ? ' ag-panel--active' : ''}`}
            type="button"
            onClick={() => setActive(index)}
            onMouseEnter={() => { if (trigger === 'hover') setActive(index); }}
            onFocus={() => setActive(index)}
            onKeyDown={event => handleKeyDown(index, event)}
            aria-pressed={isActive}
            aria-label={`${item.label || `Photo ${index + 1}`}. ${item.alt || ''}${isActive ? ' Selected.' : ' Select photo.'}`}
          >
            <span className="ag-panel__frame" aria-hidden="true">
              <span className="ag-panel__media" ref={element => { mediaRefs.current[index] = element; }}>
                <img src={item.image} alt="" draggable="false" loading={index > 2 ? 'lazy' : 'eager'} />
              </span>
              <span className="ag-panel__overlay" ref={element => { overlayRefs.current[index] = element; }} />
            </span>
            {showLabels && <span className="ag-panel__label" aria-hidden="true">
              <span className="ag-panel__bar" ref={element => { barRefs.current[index] = element; }} />
              <span className="ag-panel__text" ref={element => { textRefs.current[index] = element; }}>{item.label}</span>
            </span>}
          </button>
        );
      })}
    </div>
  );
}
