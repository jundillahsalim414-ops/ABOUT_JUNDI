'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AppImage from '@/components/ui/AppImage';
import { projectDetails } from '@/data/projectDetails';

const methodColors: Record<string, string> = {
  GET: '#22C55E',
  POST: '#3B82F6',
  PUT: '#F59E0B',
  DELETE: '#EF4444',
  PATCH: '#8B5CF6'
};

type Props = {
  projectId: string;
};

export default function ProjectDetailContent({ projectId }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'api' | 'schema' | 'architecture'>('overview');
  const [activeApi, setActiveApi] = useState(0);

  const project = projectDetails[projectId as keyof typeof projectDetails];

  if (!project) {
    notFound();
  }

  const availableTabs = [
    { id: 'overview' as const, label: 'Overview' },
    ...(project.architecture.length ? [{ id: 'architecture' as const, label: 'Architecture' }] : []),
    ...(project.apiExamples.length ? [{ id: 'api' as const, label: 'REST API' }] : []),
    ...(project.dbSchema.trim() ? [{ id: 'schema' as const, label: 'DB Schema' }] : []),
  ];

  return (
    <div className="route-page project-detail-page">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-sm text-muted-foreground mb-8">

          <Link href="/" className="hover:text-foreground transition-colors notranslate" translate="no">Home</Link>
          <span>/</span>
          <Link href="/#projects" className="hover:text-foreground transition-colors notranslate" translate="no">Projects</Link>
          <span>/</span>
          <span className="text-foreground notranslate" translate="no">{project.title}</span>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-10">

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-badge-success notranslate" translate="no">{project.status}</span>
            <span className="text-xs text-muted-foreground font-mono notranslate" translate="no">{project.date}</span>
            <span className="text-border">·</span>
            <span className="text-xs text-muted-foreground notranslate" translate="no">{project.company}</span>
          </div>
          <h1 className="hero-headline text-foreground mb-3 notranslate" translate="no">{project.title}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl notranslate" translate="no">{project.subtitle}</p>

          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((tag) =>
            <span key={tag} className="tag-badge notranslate" translate="no">{tag}</span>
            )}
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex max-w-full flex-col items-start gap-1 btn-secondary"
              aria-label="Open live project in a new tab"
            >
              <span className="notranslate" translate="no">Visit Live Site</span>
              <span className="max-w-full break-all font-mono text-xs text-accent notranslate" translate="no">{project.liveUrl}</span>
            </a>
          )}
        </motion.div>

        {/* Hero Image */}
        {project.metrics.length > 0 && <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative rounded-2xl overflow-hidden h-72 sm:h-96 mb-10">

          <AppImage
            src={project.image}
            alt="Server room with blue LED lighting, dark atmospheric data center environment with rows of rack servers"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 80vw" />

          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        </motion.div>}

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">

          {project.metrics.map((m) =>
          <div key={m.label} className="glass-card p-5 text-center">
              <div className="stat-number text-gradient-primary notranslate" translate="no">{m.value}</div>
              <div className="text-xs text-muted-foreground mt-1 notranslate" translate="no">{m.label}</div>
            </div>
          )}
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-border/30 pb-4">
          {availableTabs.map((tab) =>
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-sm font-600 capitalize transition-all duration-300 ${
            activeTab === tab.id ?
            'bg-primary text-primary-foreground' :
            'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`
            }>

              <span className="notranslate" translate="no">{tab.label}</span>
            </button>
          )}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}>

          {/* Overview */}
          {activeTab === 'overview' &&
          <div className="space-y-8">
              <div className="glass-card p-8">
                <h2 className="text-xl font-700 text-foreground mb-4 notranslate" translate="no">Project Overview</h2>
                <p className="text-muted-foreground leading-relaxed notranslate" translate="no">{project.overview}</p>
              </div>

              {/* Challenges */}
              {project.challenges.length > 0 && (
              <div>
                <h2 className="text-xl font-700 text-foreground mb-5 notranslate" translate="no">Challenges &amp; Solutions</h2>
                <div className="space-y-4">
                  {project.challenges.map((c, i) =>
                <div key={i} className="glass-card p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-mono font-700 text-sm flex-shrink-0">
                          {i + 1}
                        </div>
                        <div>
                          <h3 className="font-700 text-foreground mb-2 notranslate" translate="no">{c.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3"><span className="text-warning font-600 notranslate" translate="no">Problem: </span><span className="notranslate" translate="no">{c.desc}</span></p>
                          <p className="text-sm text-muted-foreground"><span className="text-success font-600 notranslate" translate="no">Solution: </span><span className="notranslate" translate="no">{c.solution}</span></p>
                        </div>
                      </div>
                    </div>
                )}
                </div>
              </div>
              )}

              {/* Lessons */}
              {project.lessons.length > 0 && (
              <div className="glass-card p-8">
                <h2 className="text-xl font-700 text-foreground mb-5 notranslate" translate="no">Lessons Learned</h2>
                <ul className="space-y-3">
                  {project.lessons.map((l, i) =>
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground notranslate" translate="no">
                      <span className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 text-accent flex items-center justify-center text-xs font-700 flex-shrink-0 mt-0.5">{i + 1}</span>
                      {l}
                    </li>
                )}
                </ul>
              </div>
              )}

              {/* Screenshots */}
              {project.screenshots.length > 0 && (
              <div>
                <h2 className="text-xl font-700 text-foreground mb-5 notranslate" translate="no">Screenshots</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.screenshots.map((s, i) =>
                <div key={i} className="glass-card overflow-hidden group">
                      <div className="relative h-40 overflow-hidden">
                        <AppImage
                      src={s.url}
                      alt={`${s.caption} — dark atmospheric tech visualization with blue tones`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw" />

                      </div>
                      <div className="p-3">
                        <p className="text-xs text-muted-foreground text-center notranslate" translate="no">{s.caption}</p>
                      </div>
                    </div>
                )}
                </div>
              </div>
              )}
            </div>
          }

          {/* Architecture */}
          {activeTab === 'architecture' &&
          <div className="space-y-6">
              <div className="glass-card p-8">
                <h2 className="text-xl font-700 text-foreground mb-6 notranslate" translate="no">System Architecture</h2>
                <div className="space-y-4">
                  {project.architecture.map((layer, i) =>
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-4 p-4 rounded-xl border border-border/40 hover:border-primary/30 transition-colors">

                      <div className="flex-shrink-0 flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-700" style={{ background: `${layer.color}15`, border: `1px solid ${layer.color}30`, color: layer.color }}>
                          {i + 1}
                        </div>
                        {i < project.architecture.length - 1 &&
                    <div className="w-px h-6 mt-1" style={{ background: `${layer.color}40` }} />
                    }
                      </div>
                      <div>
                        <h3 className="font-700 text-sm mb-1 notranslate" translate="no" style={{ color: layer.color }}>{layer.layer}</h3>
                        <p className="text-sm text-muted-foreground notranslate" translate="no">{layer.desc}</p>
                      </div>
                    </motion.div>
                )}
                </div>
              </div>

              {/* Auth Flow */}
              <div className="glass-card p-8">
                <h2 className="text-xl font-700 text-foreground mb-6 notranslate" translate="no">Authentication Flow</h2>
                <div className="font-mono text-sm space-y-2">
                  {[
                { step: 'Client', action: '→ POST /auth/token (credentials)', color: '#9CA3AF' },
                { step: 'Gateway', action: '→ Validate credentials against user-service', color: '#3B82F6' },
                { step: 'user-svc', action: '→ Verify password hash (bcrypt)', color: '#06B6D4' },
                { step: 'Gateway', action: '→ Issue JWT (RS256, 1hr expiry)', color: '#3B82F6' },
                { step: 'Client', action: '→ Subsequent requests: Authorization: Bearer &lt;token&gt;', color: '#9CA3AF' },
                { step: 'Gateway', action: '→ Validate JWT signature via cached JWK', color: '#3B82F6' },
                { step: 'Gateway', action: '→ Check token blacklist in Redis (O(1))', color: '#3B82F6' },
                { step: 'Gateway', action: '→ Route to target service with X-User-ID header', color: '#22C55E' }].
                map((line, i) =>
                <div key={i} className="flex gap-3 notranslate" translate="no">
                      <span className="w-20 flex-shrink-0 font-700" style={{ color: line.color }}>{line.step}</span>
                      <span className="text-muted-foreground">{line.action}</span>
                    </div>
                )}
                </div>
              </div>
            </div>
          }

          {/* REST API */}
          {activeTab === 'api' &&
          <div className="space-y-6">
              {/* Endpoint Selector */}
              <div className="flex flex-wrap gap-2">
                {project.apiExamples.map((api, i) =>
              <button
                key={i}
                onClick={() => setActiveApi(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono transition-all ${
                activeApi === i ? 'bg-surface border border-primary/30' : 'bg-muted/30 border border-border/40 hover:border-border'}`
                }>

                    <span className="font-700 text-xs px-1.5 py-0.5 rounded notranslate" translate="no" style={{ background: `${methodColors[api.method]}20`, color: methodColors[api.method] }}>
                      {api.method}
                    </span>
                    <span className="text-muted-foreground text-xs notranslate" translate="no">{api.endpoint}</span>
                  </button>
              )}
              </div>

              {/* API Detail */}
              {project.apiExamples.length > 0 &&
              <motion.div
              key={activeApi}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4">

                <div className="glass-card p-5 flex items-center gap-3">
                  <span className="font-700 text-sm px-3 py-1 rounded-lg notranslate" translate="no" style={{ background: `${methodColors[project.apiExamples[activeApi].method]}15`, color: methodColors[project.apiExamples[activeApi].method] }}>
                    {project.apiExamples[activeApi].method}
                  </span>
                  <code className="font-mono text-sm text-foreground notranslate" translate="no">{project.apiExamples[activeApi].endpoint}</code>
                  <span className="ml-auto text-xs text-muted-foreground notranslate" translate="no">{project.apiExamples[activeApi].desc}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-success/10 text-success border border-success/20 font-mono notranslate" translate="no">
                    {project.apiExamples[activeApi].status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="terminal-window">
                    <div className="terminal-header">
                      <span className="terminal-dot" style={{ background: '#FF5F57' }} />
                      <span className="terminal-dot" style={{ background: '#FEBC2E' }} />
                      <span className="terminal-dot" style={{ background: '#28C840' }} />
                      <span className="font-mono text-xs text-muted-foreground ml-2 notranslate" translate="no">Request</span>
                    </div>
                    <pre className="p-5 text-xs font-mono text-success overflow-x-auto notranslate" translate="no">
                      {project.apiExamples[activeApi].request}
                    </pre>
                  </div>
                  <div className="terminal-window">
                    <div className="terminal-header">
                      <span className="terminal-dot" style={{ background: '#FF5F57' }} />
                      <span className="terminal-dot" style={{ background: '#FEBC2E' }} />
                      <span className="terminal-dot" style={{ background: '#28C840' }} />
                      <span className="font-mono text-xs text-muted-foreground ml-2 notranslate" translate="no">Response</span>
                    </div>
                    <pre className="p-5 text-xs font-mono text-accent overflow-x-auto notranslate" translate="no">
                      {project.apiExamples[activeApi].response}
                    </pre>
                  </div>
                </div>
              </motion.div>
              }
            </div>
          }

          {/* DB Schema */}
          {activeTab === 'schema' &&
          <div className="space-y-6">
              <div className="terminal-window">
                <div className="terminal-header">
                  <span className="terminal-dot" style={{ background: '#FF5F57' }} />
                  <span className="terminal-dot" style={{ background: '#FEBC2E' }} />
                  <span className="terminal-dot" style={{ background: '#28C840' }} />
                  <span className="font-mono text-xs text-muted-foreground ml-2 notranslate" translate="no">schema.sql</span>
                </div>
                <pre className="p-6 text-xs sm:text-sm font-mono text-foreground/90 overflow-x-auto leading-relaxed whitespace-pre notranslate" translate="no">
                  <span className="code-comment">{project.dbSchema.split('\n').map((line, i) => {
                    if (line.startsWith('--')) return <span key={i} className="code-comment notranslate" translate="no">{line}{'\n'}</span>;
                    if (line.match(/^(CREATE|ALTER|DROP|INSERT)/)) return <span key={i} className="code-keyword notranslate" translate="no">{line}{'\n'}</span>;
                    if (line.includes('VARCHAR') || line.includes('INTEGER') || line.includes('BOOLEAN') || line.includes('BIGSERIAL') || line.includes('UUID') || line.includes('INET') || line.includes('TIMESTAMPTZ')) {
                      return <span key={i} className="code-value notranslate" translate="no">{line}{'\n'}</span>;
                    }
                    return <span key={i} className="notranslate" translate="no">{line}{'\n'}</span>;
                  })}</span>
                </pre>
              </div>

              {/* ER Diagram Placeholder */}
              <div className="glass-card p-8">
                <h3 className="font-700 text-foreground mb-6 flex items-center gap-2 notranslate" translate="no">
                  <span>📊</span> Entity Relationship Diagram
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                { name: 'routes', fields: ['id PK', 'path UNIQUE', 'target', 'rate_limit', 'auth', 'enabled'], color: '#3B82F6' },
                { name: 'request_logs', fields: ['id PK', 'route_id FK', 'method', 'status_code', 'latency_ms', 'created_at'], color: '#06B6D4' },
                { name: 'rate_limit_state', fields: ['key PK', 'count', 'window_start', 'ttl'], color: '#8B5CF6' }].
                map((table) =>
                <div key={table.name} className="rounded-xl border overflow-hidden notranslate" translate="no" style={{ borderColor: `${table.color}30` }}>
                      <div className="px-4 py-2 font-mono text-sm font-700 notranslate" translate="no" style={{ background: `${table.color}15`, color: table.color }}>
                        {table.name}
                      </div>
                      <div className="divide-y divide-border/30">
                        {table.fields.map((f) =>
                    <div key={f} className="px-4 py-2 font-mono text-xs text-muted-foreground notranslate" translate="no">
                            {f}
                          </div>
                    )}
                      </div>
                    </div>
                )}
                </div>
              </div>
            </div>
          }
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-16 pt-8 border-t border-border/30">
          <Link href="/#projects" className="flex items-center gap-2 text-sm font-600 text-muted-foreground hover:text-foreground transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="notranslate" translate="no">All Projects</span>
          </Link>
          {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2 text-sm">
            <span className="notranslate" translate="no">Visit Live Site</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          ) : (
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2 text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="notranslate" translate="no">View on GitHub</span>
          </a>
          )}
        </div>
      </div>
    </div>);

}
