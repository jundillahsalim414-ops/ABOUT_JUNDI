'use client';
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '1+', label: 'Years Experience' },
  { value: '3+', label: 'Projects Shipped' },
  { value: '12', label: 'APIs Built' },
  { value: '2', label: 'Certifications' },
];

const timelineItems = [
  { year: '2023', title: 'Started My Coding Journey', org: 'programming through YouTube', desc: 'Began learning programming through YouTube and personal projects, starting with frontend development using <span className="notranslate" translate="no">HTML</span>, <span className="notranslate" translate="no">CSS</span>, and <span className="notranslate" translate="no">JavaScript</span>.' },
  { year: '2024', title: 'Backend Development Training', org: 'B2Camp Indonesia', desc: 'Focused on <span className="notranslate" translate="no">Java</span>, <span className="notranslate" translate="no">Spring Boot</span>, <span className="notranslate" translate="no">REST APIs</span>, database design, <span className="notranslate" translate="no">Docker</span>, and backend software engineering through hands-on projects.' },
  { year: '2025', title: 'Backend Engineer', org: 'Backend Developer Intern / Contract – PT Mega Mitra Mentari', desc: 'Worked for six months developing and maintaining backend services for an <span className="notranslate" translate="no">Incentive Engine</span> system using <span className="notranslate" translate="no">Java</span> and <span className="notranslate" translate="no">Spring Boot</span>. Contributed to <span className="notranslate" translate="no">API</span> development, database integration, and business logic implementation.' },
  { year: '2025 – Present', title: 'Backend Developer', org: 'PT IDEASIA', desc: 'Building and maintaining backend services for an <span className="notranslate" translate="no">Incentive Engine</span> platform using <span className="notranslate" translate="no">Java</span> and <span className="notranslate" translate="no">Spring Boot</span>, with responsibilities including <span className="notranslate" translate="no">API</span> development, database management, and <span className="notranslate" translate="no">Docker</span>-based deployments.' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto mb-16"
      >
        <span className="section-label">About Me</span>
        <h2 className="section-headline mt-3 text-foreground">
          Structure first.
          <span className="text-gradient-primary"> Resilience follows.</span>
        </h2>
        <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
          A closer look at the decisions, disciplines, and experience behind dependable backend systems.
        </p>
      </motion.div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >
        {/* Bento Grid */}
        {/* BENTO AUDIT: 6 cards — WhoIAm(cs-6 rs-2), Philosophy(cs-3), Achievements(cs-3), Education(cs-3), PersonalStory(cs-3), CareerJourney(cs-12) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4">

          {/* [col 1-6 rs-2: WhoIAm] */}
          <motion.div variants={cardVariants} className="min-w-0 md:col-span-2 xl:col-span-6 xl:row-span-2 glass-card p-8 flex flex-col justify-between min-h-[400px]">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-700 text-foreground">Who I Am</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I&apos;m <span className="notranslate" translate="no">Jundillah Salim Al-Ayubi</span>, a Backend Software Engineer specializing in <span className="notranslate" translate="no">Java</span> and <span className="notranslate" translate="no">Spring Boot</span>. I work between business rules and services: shaping explicit <span className="notranslate" translate="no">API</span> contracts, durable data models, and deployments that teams can observe and maintain.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My experience includes developing <span className="notranslate" translate="no">Incentive Engine</span> systems and contributing to simple core banking applications. I have hands-on experience with <span className="notranslate" translate="no">Java</span>, <span className="notranslate" translate="no">Spring Boot</span>, <span className="notranslate" translate="no">MySQL</span>, <span className="notranslate" translate="no">PostgreSQL</span>, <span className="notranslate" translate="no">Docker</span>, and <span className="notranslate" translate="no">API</span> integrations. On the frontend side, I have basic knowledge of <span className="notranslate" translate="no">React</span>, <span className="notranslate" translate="no">Flutter</span>, and <span className="notranslate" translate="no">TypeScript</span>, allowing me to collaborate effectively across the full development lifecycle.
                I&apos;m passionate about backend engineering, continuously improving my technical skills, and building scalable and maintainable systems that deliver real business value.
              </p>
            </div>
            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats?.map((stat) => (
                <div key={stat?.label} className="bg-muted/30 rounded-xl p-4 border border-border/50">
                  <div className="stat-number text-gradient-primary">{stat?.value}</div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">{stat?.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* [col 7-9: Philosophy] */}
          <motion.div variants={cardVariants} className="min-w-0 md:col-span-1 xl:col-span-3 glass-card p-6 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="font-700 text-foreground">My Philosophy</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Reliable systems begin with clear boundaries. I keep contracts explicit, failure modes visible, and operations in the design from day one.
            </p>
            <div className="mt-auto flex flex-wrap gap-2">
              {['SOLID', 'DDD', 'TDD', 'Clean Arch']?.map((p) => (
                <span key={p} className="tag-badge-accent text-xs notranslate" translate="no">{p}</span>
              ))}
            </div>
          </motion.div>

          {/* [col 10-12: Achievements] */}
          <motion.div variants={cardVariants} className="min-w-0 md:col-span-1 xl:col-span-3 glass-card p-6 flex flex-col gap-4" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(6,182,212,0.05) 100%)' }}>
            <div className="w-10 h-10 rounded-lg bg-success/10 border border-success/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h3 className="font-700 text-foreground">Achievements</h3>
            <ul className="space-y-2">
              {[
                '2M+ daily events processed',
                '60% <span className="notranslate" translate="no">DB</span> query optimization',
                '40% latency reduction'
              ]?.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 flex-shrink-0" />
                  <span dangerouslySetInnerHTML={{ __html: item }} />
                </li>
              ))}
            </ul>
          </motion.div>

          {/* [col 7-9: Education] */}
          <motion.div variants={cardVariants} className="min-w-0 md:col-span-1 xl:col-span-3 glass-card p-6 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <h3 className="font-700 text-foreground">Education</h3>
            <div>
              <p className="text-sm font-600 text-foreground">B2Camp Indonesia</p>
              <p className="text-xs text-muted-foreground mt-1">2024 — 2025</p>
            </div>
            <div className="mt-auto">
              <p className="text-xs text-muted-foreground">Focused on <span className="notranslate" translate="no">Java</span> and <span className="notranslate" translate="no">Spring Boot</span> development, <span className="notranslate" translate="no">RESTful API</span> design, database engineering, <span className="notranslate" translate="no">Docker</span>, and backend application development. Gained hands-on experience in building scalable backend services and applying software engineering best practices.</p>
            </div>
          </motion.div>

          {/* [col 10-12: PersonalStory] */}
          <motion.div variants={cardVariants} className="min-w-0 md:col-span-1 xl:col-span-3 glass-card p-6 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="font-700 text-foreground">Personal Story</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
             I began by building small frontend applications, then grew more curious about what holds a product together: its rules, data, and communication between services. That curiosity led me to backend engineering, where I now focus on <span className="notranslate" translate="no">Java</span> and <span className="notranslate" translate="no">Spring Boot</span> while continuing to deepen my craft.
            </p>
          </motion.div>

          {/* [col 1-12: CareerJourney] */}
          <motion.div variants={cardVariants} className="min-w-0 md:col-span-2 xl:col-span-12 glass-card p-8">
            <h3 className="font-700 text-foreground mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </span>
              Career Journey
            </h3>
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-8">
              {timelineItems?.map((item, i) => (
                <div key={i} className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-mono font-700 text-primary">
                      {i + 1}
                    </div>
                    <span className="text-xs font-mono text-accent notranslate" translate="no">{item?.year}</span>
                  </div>
                  <h4 className="text-sm font-700 text-foreground mb-1">{item?.title}</h4>
                  <p className="text-xs text-primary mb-2 notranslate" translate="no">{item?.org}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: item?.desc }} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}