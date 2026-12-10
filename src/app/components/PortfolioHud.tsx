'use client';

import { useEffect, useState } from 'react';

const chapters = [
  { id: 'hero', label: 'OVERVIEW' },
  { id: 'about', label: 'ARCHITECTURE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'tech-stack', label: 'TECH STACK' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'contact', label: 'CONTACT' },
];

export default function PortfolioHud() {
  const [activeChapter, setActiveChapter] = useState('hero');
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const targets = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null);
    if (!targets.length) return;
    const footer = document.querySelector('footer');

    let frame = 0;
    const updateActiveChapter = () => {
      const focusLine = window.innerHeight * 0.4;
      const active = targets.find((target) => {
        const bounds = target.getBoundingClientRect();
        return bounds.top <= focusLine && bounds.bottom > focusLine;
      });
      const closest = active ?? targets.reduce((nearest, target) => {
        const nearestBounds = nearest.getBoundingClientRect();
        const bounds = target.getBoundingClientRect();
        return Math.abs(bounds.top - focusLine) < Math.abs(nearestBounds.top - focusLine) ? target : nearest;
      }, targets[0]);
      setActiveChapter(closest.id);
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActiveChapter();
      });
    };
    const observer = new IntersectionObserver(scheduleUpdate, { threshold: 0 });
    const footerObserver = footer
      ? new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0.05 })
      : null;

    targets.forEach((target) => observer.observe(target));
    if (footer) footerObserver?.observe(footer);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    scheduleUpdate();
    return () => {
      observer.disconnect();
      footerObserver?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const jumpTo = (id: string) => {
    setActiveChapter(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="hud-frame" aria-hidden="true">
        <span className="hud-frame-corner hud-frame-corner-top-left" />
        <span className="hud-frame-corner hud-frame-corner-top-right" />
        <span className="hud-frame-corner hud-frame-corner-bottom-left" />
        <span className="hud-frame-corner hud-frame-corner-bottom-right" />
      </div>

      {!footerVisible && (
        <nav className="chapter-nav" aria-label="Portfolio chapters">
        <span className="chapter-nav-heading">INDEX / 06</span>
        {chapters.map((chapter, index) => {
          const isActive = activeChapter === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              className={`chapter-nav-item${isActive ? ' is-active' : ''}`}
              onClick={() => jumpTo(chapter.id)}
              aria-current={isActive ? 'location' : undefined}
              aria-label={`Go to ${chapter.label.toLowerCase()}`}
            >
              <span className="chapter-nav-number">0{index + 1}</span>
              <span className="chapter-nav-label">{chapter.label}</span>
            </button>
          );
        })}
        </nav>
      )}

      {activeChapter === 'hero' && (
        <div className="world-hud-bottom">
          <div className="world-hud-status">
            <span className="world-hud-pulse" />
            <span>BACKEND SYSTEMS / ONLINE</span>
          </div>
          <button className="world-hud-scroll" type="button" onClick={() => jumpTo('about')}>
            <span>SCROLL TO EXPLORE</span>
            <span className="world-hud-arrow" aria-hidden="true">↓</span>
          </button>
          <a className="world-hud-contact" href="#contact">
            <span>CHAT / CONTACT</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
    </>
  );
}