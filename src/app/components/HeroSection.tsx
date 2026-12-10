'use client';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';

// x/y are precomputed (radius 200, angle in degrees) instead of calling Math.cos/Math.sin
// at render time — trig functions are not guaranteed bit-identical across JS engines
// (server Node/V8 vs client browser), which was producing SSR/CSR hydration mismatches
// on the "left"/"top" inline styles below.
const floatingBadges = [
  { name: 'Java', color: '#F89820', icon: '☕', x: 200, y: 0 },
  { name: 'Spring Boot', color: '#6DB33F', icon: '🌿', x: 153, y: 129 },
  // { name: 'Laravel', color: '#FF2D20', icon: '🔴', x: 35, y: 197 },
  { name: 'Node.js', color: '#68A063', icon: '⬡', x: -100, y: 173 },
  { name: 'PostgreSQL', color: '#336791', icon: '🐘', x: -188, y: 68 },
  { name: 'Docker', color: '#2496ED', icon: '🐳', x: -188, y: -68 },
  { name: 'AWS', color: '#FF9900', icon: '☁', x: -100, y: -173 },
  { name: 'Git', color: '#F05032', icon: '⎇', x: 35, y: -197 },
  { name: 'REST API', color: '#06B6D4', icon: '⚡', x: 153, y: -129 },
];

function FloatingBadge({ badge, index }: { badge: typeof floatingBadges[0]; index: number }) {
  return (
    <motion.div
      className="absolute flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold font-mono whitespace-nowrap z-20 notranslate" translate="no"
      style={{
        left: `calc(50% + ${badge.x}px)`,
        top: `calc(50% + ${badge.y}px)`,
        transform: 'translate(-50%, -50%)',
        background: `linear-gradient(135deg, rgba(17,24,39,0.95) 0%, rgba(17,24,39,0.85) 100%)`,
        border: `1px solid ${badge.color}40`,
        boxShadow: `0 0 12px ${badge.color}25, inset 0 1px 0 rgba(255,255,255,0.05)`,
        color: badge.color,
        backdropFilter: 'blur(12px)',
      }}
      animate={{
        y: [0, -6, 0],
        x: [0, index % 2 === 0 ? 3 : -3, 0],
        rotate: [0, index % 2 === 0 ? 1.5 : -1.5, 0],
      }}
      transition={{
        duration: 3 + index * 0.4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: index * 0.3,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.15, boxShadow: `0 0 20px ${badge.color}50` }}
    >
      <span style={{ fontSize: '10px' }}>{badge.icon}</span>
      {badge.name}
    </motion.div>
  );
}

function ProfilePhotoContainer() {
  return (
    <div className="relative flex items-center justify-center" style={{ width: '480px', height: '480px' }}>
      {/* Outer animated gradient ring - KODE LAMA TETAP ADA */}
      <motion.div
        className="absolute rounded-3xl"
        style={{
          width: '320px',
          height: '380px',
          background: 'conic-gradient(from 0deg, #3B82F6, #06B6D4, #8B5CF6, #3B82F6)',
          padding: '2px',
          borderRadius: '28px',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        <div
          className="w-full h-full rounded-3xl"
          style={{ background: '#030712', borderRadius: '26px' }}
        />
      </motion.div>

      {/* Soft blue glow behind photo - KODE LAMA TETAP ADA */}
      <div
        className="absolute rounded-3xl"
        style={{
          width: '340px',
          height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.35) 0%, rgba(6,182,212,0.2) 40%, transparent 70%)',
          filter: 'blur(30px)',
          borderRadius: '28px',
        }}
      />

      {/* Second glow pulse - KODE LAMA TETAP ADA */}
      <motion.div
        className="absolute rounded-3xl"
        style={{
          width: '360px',
          height: '420px',
          background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.2) 0%, transparent 60%)',
          filter: 'blur(40px)',
          borderRadius: '28px',
        }}
        animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Glassmorphism photo card - KODE UTAMA YANG DIUBAH */}
      <motion.div
        className="relative z-10 overflow-hidden"
        style={{
          width: '300px',
          height: '360px',
          borderRadius: '24px',
          background: 'rgba(0,0,0,0.2)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.15)',
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Ganti bagian siluet lama dengan AppImage di sini */}
        <AppImage
          src="/assets/images/profile_photo.png" 
          alt="Jundillah Salim"
          className="w-full h-full object-cover"
          fill={true}
        />
      </motion.div>

      {/* Floating elements & badges - KODE LAMA TETAP ADA */}
      <motion.div
        className="absolute top-8 right-8 w-3 h-3 rounded-full"
        style={{ background: '#3B82F6', boxShadow: '0 0 12px #3B82F6' }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-12 left-8 w-2 h-2 rounded-full"
        style={{ background: '#06B6D4', boxShadow: '0 0 10px #06B6D4' }}
        animate={{ scale: [1, 1.8, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />
      {/* ... (Badge mapping tetap sama) */}
      {floatingBadges.map((badge, i) => (
        <FloatingBadge key={badge.name} badge={badge} index={i} />
      ))}
    </div>
  );
}

export default function HeroSection() {
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (glowRef.current) {
      glowRef.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background pt-16">
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-100" />

      {/* Aurora Background */}
      <div className="absolute inset-0 aurora-bg animate-aurora pointer-events-none" />

      {/* Floating Orbs */}
      <div className="floating-orb orb-blue animate-aurora" style={{ width: '600px', height: '600px', top: '-15%', left: '-10%', animationDelay: '0s' }} />
      <div className="floating-orb orb-cyan animate-aurora" style={{ width: '400px', height: '400px', top: '40%', right: '-5%', animationDelay: '3s' }} />
      <div className="floating-orb orb-purple animate-aurora" style={{ width: '300px', height: '300px', bottom: '-10%', left: '30%', animationDelay: '5s' }} />

      {/* Mouse Glow */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed z-10 w-[400px] h-[400px] rounded-full transition-transform duration-75"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)', top: 0, left: 0 }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-16 items-center justify-between">

          {/* Left: Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6 flex-1 max-w-xl"
          >
            <motion.div variants={itemVariants}>
              <span className="section-label flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse inline-block" />
                Available for Work
              </span>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-muted-foreground text-lg font-medium">Hello, I&apos;m</p>
            </motion.div>

            <motion.h1 variants={itemVariants} className="hero-headline">
              <span className="text-foreground block notranslate" translate="no">Jundiilah Salim Al-Ayubi</span>
              <span className="shimmer-text block">Backend Engineer</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-muted-foreground text-lg leading-relaxed">
              Build <span className="text-primary font-semibold">scalable APIs</span>,
              design <span className="text-accent font-semibold">reliable systems</span>,
              and create <span className="text-success font-semibold">secure backend solutions</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-2">
              <a href="/assets/cv.pdf" download className="btn-primary flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download CV
              </a>
              <a href="#projects" className="btn-secondary flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                View Projects
              </a>
              <a href="#contact" className="btn-secondary flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Me
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
              <a href="https://github.com/jundillahsalim414-ops" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span className="notranslate" translate="no">GitHub</span>
              </a>
              <span className="text-border">·</span>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span className="notranslate" translate="no">LinkedIn</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Profile Photo — shown FIRST on mobile (flex-col-reverse) */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0 flex items-center justify-center"
          >
            <ProfilePhotoContainer />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground font-mono">scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 rounded-full border border-border/60 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}