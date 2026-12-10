'use client';
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const experiences = [
  {
    company: '<span className="notranslate" translate="no">PT.Mega Mitra Mentari</span>',
    position: '<span className="notranslate" translate="no">Junior Backend Developer</span>',
    duration: 'Agustus 2024 – Feb 2025',
    location: 'Bandung, Jawa Barat (Onsite)',
    type: '<span className="notranslate" translate="no">Full-time</span>',
    color: '#06B6D4',
    responsibilities: [
      'Led microservices migration from monolith, decomposing 150K LOC codebase',
      'Built real-time inventory <span className="notranslate" translate="no">API</span> serving 50K+ SKUs across 8 warehouses',
      'Implemented distributed caching layer reducing <span className="notranslate" translate="no">DB</span> load by 70%',
      'Wrote comprehensive <span className="notranslate" translate="no">API</span> documentation using <span className="notranslate" translate="no">Swagger</span>/<span className="notranslate" translate="no">OpenAPI 3.0</span>',
    ],
    tech: ['<span className="notranslate" translate="no">Java Spring Boot</span>', '<span className="notranslate" translate="no">Oracle</span>', '<span className="notranslate" translate="no">Docker</span>', '<span className="notranslate" translate="no">Git</span>', '<span className="notranslate" translate="no">Postman</span>', '<span className="notranslate" translate="no">Redis</span>', '<span className="notranslate" translate="no">Kafka</span>'],
    achievements: ['70% <span className="notranslate" translate="no">DB</span> load reduction', '<span className="notranslate" translate="no">Microservices</span> migration'],
  },
  {
    company: '<span className="notranslate" translate="no">Idea Asia.</span>',
    position: '<span className="notranslate" translate="no">Junior Backend Developer</span>',
    duration: 'Juli 2025 - Persent',
    location: 'Bandung, Jawa Barat (Remote)',
    type: '<span className="notranslate" translate="no">Full-time</span>',
    color: '#8B5CF6',
    responsibilities: [
      'Built and maintained 15+ <span className="notranslate" translate="no">REST APIs</span> consumed by <span className="notranslate" translate="no">iOS</span> and <span className="notranslate" translate="no">Android</span> apps',
      'Optimized slow <span className="notranslate" translate="no">PostgreSQL</span> queries — 60% average improvement',
      'Developed automated test suites with 85% code coverage',
      'Integrated third-party services: <span className="notranslate" translate="no">Stripe</span>, <span className="notranslate" translate="no">Twilio</span>, <span className="notranslate" translate="no">SendGrid</span>',
    ],
    tech: ['<span className="notranslate" translate="no">Java Spring Boot</span>', '<span className="notranslate" translate="no">Oracle</span>', '<span className="notranslate" translate="no">Docker</span>', '<span className="notranslate" translate="no">Git</span>', '<span className="notranslate" translate="no">Postman</span>', '<span className="notranslate" translate="no">Redis</span>', '<span className="notranslate" translate="no">Kafka</span>'],
    achievements: ['60% query optimization', '85% test coverage'],
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="section-label">Experience</span>
          <h2 className="section-headline mt-3 text-foreground">
            Practice shaped by
            <span className="text-gradient-primary"> real constraints.</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
            Each role added another layer: from reliable endpoints and data access to delivery, testing, and production support.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px experience-line opacity-30 hidden sm:block" />

          <div className="space-y-8">
            {experiences?.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-0 top-6 w-12 h-12 rounded-full border-2 items-center justify-center text-lg hidden sm:flex"
                  style={{ borderColor: exp?.color, background: `${exp?.color}15` }}
                >
                  🏢
                </div>

                <div className="timeline-card p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="font-700 text-foreground text-lg" dangerouslySetInnerHTML={{ __html: exp?.position }} />
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-600 text-sm" style={{ color: exp?.color }} dangerouslySetInnerHTML={{ __html: exp?.company }} />
                        <span className="text-border">·</span>
                        <span className="text-xs text-muted-foreground notranslate" translate="no" dangerouslySetInnerHTML={{ __html: exp?.type }} />
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-mono text-muted-foreground notranslate" translate="no">{exp?.duration}</div>
                      <div className="text-xs text-muted-foreground/70 mt-1">{exp?.location}</div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2 mb-5">
                    {exp?.responsibilities?.map((r, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: exp?.color }} />
                        <span dangerouslySetInnerHTML={{ __html: r }} />
                      </li>
                    ))}
                  </ul>

                  {/* Tech + Achievements */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border/30">
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground mb-2 font-mono uppercase tracking-wider notranslate" translate="no">Stack</p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp?.tech?.map((t) => (
                          <span key={t} className="tag-badge notranslate" translate="no" dangerouslySetInnerHTML={{ __html: t }} />
                        ))}
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <p className="text-xs text-muted-foreground mb-2 font-mono uppercase tracking-wider notranslate" translate="no">Key Wins</p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp?.achievements?.map((a) => (
                          <span key={a} className="tag-badge-success notranslate" translate="no" dangerouslySetInnerHTML={{ __html: a }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}