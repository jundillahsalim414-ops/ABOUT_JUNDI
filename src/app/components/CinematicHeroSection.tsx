'use client';

import { motion } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.2, 0.75, 0.25, 1] } },
};

export default function CinematicHeroSection() {
  return (
    <section id="hero" className="world-hero">
      <div className="world-hero-content">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.18 } } }}
          className="world-hero-copy"
        >
          <motion.div variants={reveal} className="world-hero-kicker">
            <span className="world-hero-kicker-line" />
            <span>BACKEND ENGINEER / BANDUNG, ID</span>
          </motion.div>

          <motion.p variants={reveal} className="world-hero-name notranslate" translate="no">
            Jundillah Salim Al-Ayubi
          </motion.p>

          <motion.h1 variants={reveal} className="world-hero-title">
            <span>BUILDING SCALABLE.</span>
            <span className="world-hero-title-accent">BACKEND SYSTEMS.</span>
          </motion.h1>

          <motion.p variants={reveal} className="world-hero-description">
            I design <span className="notranslate" translate="no">APIs</span>, distributed services, and dependable data flows that keep products clear under change and steady under load.
          </motion.p>

          <motion.div variants={reveal} className="world-hero-actions">
            <a className="world-hero-primary" href="#projects">
              <span>Explore Projects</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a className="world-hero-secondary" href="/project-detail/api-gateway">
              <span className="notranslate" translate="no">API Gateway</span>
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>

          <motion.div variants={reveal} className="world-hero-stack">
            <span className="world-hero-stack-label">CORE TOOLING</span>
            <span className="notranslate" translate="no">JAVA</span>
            <span className="world-hero-stack-separator">/</span>
            <span className="notranslate" translate="no">SPRING BOOT</span>
            <span className="world-hero-stack-separator">/</span>
            <span className="notranslate" translate="no">POSTGRESQL</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="world-hero-portrait"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.2, 0.75, 0.25, 1] }}
        >
          <div className="world-hero-portrait-image">
            <AppImage
              src="/assets/images/profile_photo.png"
              alt="Jundillah Salim Al-Ayubi"
              fill
              objectFit="contain"
              sizes="(max-width: 768px) 84px, (max-width: 1100px) 230px, 320px"
              className="world-hero-photo"
            />
          </div>
          <div className="world-hero-portrait-caption">
            <span className="world-hero-portrait-light" />
            <span className="notranslate" translate="no">Jundillah Salim Al-Ayubi</span>
            <span>BACKEND ENGINEER / ID</span>
          </div>
        </motion.div>

        <div className="world-hero-coordinate" aria-hidden="true">
          <span>NODE 001</span>
          <span>RELIABILITY / SCALE</span>
        </div>
        <div className="world-hero-index" aria-hidden="true">01 <span>/</span> 06</div>
      </div>
    </section>
  );
}