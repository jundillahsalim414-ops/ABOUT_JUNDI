'use client';
import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Tech {
  name: string;
  level: number;
  desc: string;
  color: string;
  icon: string;
}

interface TechCategory {
  label: string;
  icon: string;
  color: string;
  items: Tech[];
}

const techCategories: TechCategory[] = [
  {
    label: 'Backend',
    icon: '⚙️',
    color: '#3B82F6',
    items: [
      { name: '<span className="notranslate" translate="no">Java</span>', level: 85, desc: 'Backend applications, OOP, collections, multithreading.', color: '#F89820', icon: '☕' },
      { name: '<span className="notranslate" translate="no">Spring Boot</span>', level: 85, desc: '<span className="notranslate" translate="no">REST APIs</span>, JPA, Security, Microservices.', color: '#6DB33F', icon: '🍃' },
      { name: '<span className="notranslate" translate="no">REST API</span>', level: 80, desc: 'API design, integrations, documentation.', color: '#FF2D20', icon: '🔴' },
      { name: '<span className="notranslate" translate="no">Node.js</span>', level: 45, desc: 'Basic backend development and API development.', color: '#68A063', icon: '🟢' },
    ],
  },
  {
    label: 'Databases',
    icon: '🗄️',
    color: '#06B6D4',
    items: [
      { name: '<span className="notranslate" translate="no">PostgreSQL</span>', level: 80, desc: 'Relational database, query optimization, indexing, and transactions', color: '#336791', icon: '🐘' },
      { name: '<span className="notranslate" translate="no">MySQL</span>', level: 80, desc: 'Database design, relational modeling, and SQL queries', color: '#4479A1', icon: '🐬' },
      { name: '<span className="notranslate" translate="no">Oracle Database</span>', level: 85, desc: 'PL/SQL, relational database management, and enterprise applications', color: '#47A248', icon: '🍃' },
      { name: '<span className="notranslate" translate="no">Redis</span>', level: 70, desc: 'Caching, key-value storage, and improving application performance.', color: '#DC382D', icon: '⚡' },
    ],
  },
  {
    label: 'Cloud',
    icon: '☁️',
    color: '#8B5CF6',
    items: [
      { name: '<span className="notranslate" translate="no">Docker</span>', level: 80, desc: 'Containerization, application deployment, and Docker Compose.', color: '#2496ED', icon: '🐳' },
      { name: '<span className="notranslate" translate="no">AWS</span>', level: 50, desc: 'Basic cloud services, EC2, S3, and application deployment.', color: '#FF9900', icon: '☁️' },
    ],
  },
  {
    label: 'Tools',
    icon: '🛠️',
    color: '#22C55E',
    items: [
      { name: '<span className="notranslate" translate="no">Git</span>', level: 95, desc: 'Git flow, branching strategies', color: '#F05032', icon: '🔀' },
      { name: '<span className="notranslate" translate="no">GitHub</span>', level: 93, desc: '<span className="notranslate" translate="no">CI/CD</span>, Actions, PR reviews', color: '#F9FAFB', icon: '🐙' },
      { name: '<span className="notranslate" translate="no">Postman</span>', level: 90, desc: '<span className="notranslate" translate="no">API</span> testing, collections, monitors', color: '#FF6C37', icon: '📮' },
      { name: '<span className="notranslate" translate="no">Kafka</span>', level: 72, desc: 'Event streaming, consumer groups', color: '#231F20', icon: '📡' },
    ],
  },
];

function TechCard({ tech, delay }: { tech: Tech; delay: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="tech-card p-5 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={hovered ? { y: -4 } : { y: 0 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{tech.icon}</span>
          <div>
            <h4 className="font-700 text-foreground text-sm" dangerouslySetInnerHTML={{ __html: tech.name }} />
            <p className="text-xs text-muted-foreground mt-0.5" dangerouslySetInnerHTML={{ __html: tech.desc }} />
          </div>
        </div>
        <span className="text-xs font-mono font-700 notranslate" translate="no" style={{ color: tech.color }}>
          {tech.level}%
        </span>
      </div>
      {/* Level Bar */}
      <div className="h-1 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${tech.color}, ${tech.color}99)` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${tech.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.3, ease: 'easeOut' }}
        />
      </div>
      {hovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{ boxShadow: `0 0 20px ${tech.color}20` }}
        />
      )}
    </motion.div>
  );
}

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="tech-stack" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="section-label">Tech Stack</span>
          <h2 className="section-headline mt-3 text-foreground">
            The building blocks
            <span className="text-gradient-accent"> behind each service.</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl">
            The right tool follows the system boundary: application logic, persistence, delivery, and the work of keeping each layer dependable.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {techCategories.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-600 transition-all duration-300 ${
                activeCategory === i
                  ? 'text-primary-foreground shadow-lg'
                  : 'bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
              style={activeCategory === i ? { background: `linear-gradient(135deg, ${cat.color}, ${cat.color}99)`, boxShadow: `0 0 20px ${cat.color}40` } : {}}
            >
              <span>{cat.icon}</span>
              <span className="notranslate" translate="no">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Tech Cards Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          {techCategories[activeCategory].items.map((tech, i) => (
            <div key={tech.name} className="relative">
              <TechCard tech={tech} delay={i * 0.08} />
            </div>
          ))}
        </motion.div>

        {/* All Technologies Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 glass-card p-6"
        >
          <p className="text-xs text-muted-foreground mb-4 font-mono uppercase tracking-widest notranslate" translate="no">All Technologies</p>
          <div className="flex flex-wrap gap-2">
            {techCategories.flatMap(c => c.items).map((tech) => (
              <span key={tech.name} className="tag-badge notranslate" translate="no" dangerouslySetInnerHTML={{ __html: `${tech.icon} ${tech.name}` }} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}