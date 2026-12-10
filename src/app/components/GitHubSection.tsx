'use client';
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const githubStats = [
  { label: 'Public Repos', value: '48', icon: '📦' },
  { label: 'Total Stars', value: '312', icon: '⭐' },
  { label: 'Contributions', value: '1.2K', icon: '🔥' },
  { label: 'Pull Requests', value: '240', icon: '🔀' },
];

const pinnedRepos = [
  {
    name: '<span className="notranslate" translate="no">spring-api-gateway</span>',
    desc: 'Distributed <span className="notranslate" translate="no">API Gateway</span> with <span className="notranslate" translate="no">Spring Boot</span> — rate limiting, circuit breakers, <span className="notranslate" translate="no">JWT</span> auth',
    stars: 124,
    forks: 38,
    lang: '<span className="notranslate" translate="no">Java</span>',
    langColor: '#F89820',
  },
  // {
  //   name: 'laravel-ecommerce-api',
  //   desc: 'Scalable e-commerce REST API with Laravel, Redis caching, Stripe integration',
  //   stars: 89,
  //   forks: 21,
  //   lang: 'PHP',
  //   langColor: '#777BB3',
  // },
  {
    name: '<span className="notranslate" translate="no">node-notification-engine</span>',
    desc: 'Event-driven notification service — <span className="notranslate" translate="no">RabbitMQ</span>, <span className="notranslate" translate="no">WebSocket</span>, multi-channel delivery',
    stars: 67,
    forks: 14,
    lang: '<span className="notranslate" translate="no">TypeScript</span>',
    langColor: '#3178C6',
  },
  {
    name: '<span className="notranslate" translate="no">postgres-query-optimizer</span>',
    desc: '<span className="notranslate" translate="no">PostgreSQL</span> query analysis toolkit — explain plans, index suggestions, slow query log',
    stars: 32,
    forks: 8,
    lang: '<span className="notranslate" translate="no">SQL</span>',
    langColor: '#336791',
  },
];

// Deterministic pseudo-random generator (LCG, integer-only arithmetic) so the
// contribution graph renders identical values on the server and on the client —
// Math.random() produces a different value per environment/render and was causing
// hydration mismatches on this decorative graph.
function seededRandom(seed: number) {
  return ((seed * 9301 + 49297) % 233280) / 233280;
}

const langUsage = [
  { name: '<span className="notranslate" translate="no">Java</span>', pct: 42, color: '#F89820' },
  { name: '<span className="notranslate" translate="no">PHP</span>', pct: 28, color: '#777BB3' },
  { name: '<span className="notranslate" translate="no">TypeScript</span>', pct: 18, color: '#3178C6' },
  { name: '<span className="notranslate" translate="no">SQL</span>', pct: 8, color: '#336791' },
  { name: '<span className="notranslate" translate="no">Shell</span>', pct: 4, color: '#4EAA25' },
];

export default function GitHubSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="github" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-label">GitHub</span>
          <h2 className="section-headline mt-3 text-foreground">
            Small contributions.
            <span className="text-gradient-primary"> Shared foundations.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Stats + Languages */}
          <div className="space-y-5">
            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card p-5"
            >
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">GitHub Stats</p>
              <div className="grid grid-cols-2 gap-3">
                {githubStats?.map((stat) => (
                  <div key={stat?.label} className="bg-muted/30 rounded-xl p-3 border border-border/40">
                    <div className="text-lg mb-1">{stat?.icon}</div>
                    <div className="text-xl font-800 text-foreground">{stat?.value}</div>
                    <div className="text-xs text-muted-foreground">{stat?.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-5"
            >
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4 notranslate" translate="no">Most Used Languages</p>
              <div className="space-y-3">
                {langUsage?.map((lang) => (
                  <div key={lang?.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-600 text-foreground flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ background: lang?.color }} />
                        <span dangerouslySetInnerHTML={{ __html: lang?.name }} />
                      </span>
                      <span className="text-xs font-mono text-muted-foreground notranslate" translate="no">{lang?.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: lang?.color }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${lang?.pct}%` } : {}}
                        transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Contribution Graph + Pinned Repos */}
          <div className="lg:col-span-2 space-y-5">
            {/* Contribution Graph Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="glass-card p-5"
            >
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">Contribution Activity — 2025</p>
              <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(52, 1fr)' }}>
                {Array.from({ length: 364 })?.map((_, i) => {
                  const intensity = seededRandom(i + 1);
                  const opacity = intensity < 0.6 ? 0.1 : intensity < 0.75 ? 0.3 : intensity < 0.9 ? 0.6 : 1;
                  const contributions = Math.floor(seededRandom(i + 1000) * 10);
                  return (
                    <div
                      key={i}
                      className="aspect-square rounded-sm"
                      style={{ background: `rgba(59,130,246,${opacity})` }}
                      title={`${contributions} contributions`}
                    />
                  );
                })}
              </div>
              <div className="flex items-center gap-2 mt-3 justify-end">
                <span className="text-xs text-muted-foreground">Less</span>
                {[0.1, 0.3, 0.6, 1]?.map((o) => (
                  <div key={o} className="w-3 h-3 rounded-sm" style={{ background: `rgba(59,130,246,${o})` }} />
                ))}
                <span className="text-xs text-muted-foreground">More</span>
              </div>
            </motion.div>

            {/* Pinned Repos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pinnedRepos?.map((repo, i) => (
                <motion.a
                  key={repo?.name}
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="glass-card-hover p-4 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-muted-foreground flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span className="text-sm font-600 text-primary truncate" dangerouslySetInnerHTML={{ __html: repo?.name }} />
                    </div>
                    <svg className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed flex-1" dangerouslySetInnerHTML={{ __html: repo?.desc }} />
                  <div className="flex items-center gap-4 pt-2 border-t border-border/30">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: repo?.langColor }} />
                      <span dangerouslySetInnerHTML={{ __html: repo?.lang }} />
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground notranslate" translate="no">⭐ {repo?.stars}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground notranslate" translate="no">🍴 {repo?.forks}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}