'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const categories = ['All', '<span className="notranslate" translate="no">Architecture</span>', '<span className="notranslate" translate="no">Database</span>', '<span className="notranslate" translate="no">Backend</span>', '<span className="notranslate" translate="no">DevOps</span>', '<span className="notranslate" translate="no">Security</span>'];

const articles = [
{
  id: 'api-gateway-scale',
  title: 'Designing <span className="notranslate" translate="no">API Gateways</span> That Scale to Millions of Requests',
  excerpt: 'A deep dive into rate limiting strategies, circuit breaker patterns, and distributed tracing — lessons learned from building a gateway handling 2M+ daily requests at <span className="notranslate" translate="no">CloudSystems</span>.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_176d5f03b-1774025936648.png",
  category: '<span className="notranslate" translate="no">Architecture</span>',
  readTime: '12 min read',
  date: 'June 28, 2026',
  featured: true,
  tags: ['<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">API Design</span>', '<span className="notranslate" translate="no">Microservices</span>', '<span className="notranslate" translate="no">Redis</span>'],
  views: '4.2K'
},
{
  id: 'postgres-performance',
  title: '<span className="notranslate" translate="no">PostgreSQL</span> Query Optimization: From 8s to 80ms',
  excerpt: 'How I used <span className="notranslate" translate="no">EXPLAIN ANALYZE</span>, partial indexes, and query rewriting to cut a critical reporting query from 8 seconds to 80 milliseconds in a production database.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_12f0b853c-1768226064715.png",
  category: '<span className="notranslate" translate="no">Database</span>',
  readTime: '8 min read',
  date: 'May 15, 2026',
  featured: false,
  tags: ['<span className="notranslate" translate="no">PostgreSQL</span>', '<span className="notranslate" translate="no">Performance</span>', '<span className="notranslate" translate="no">Indexing</span>'],
  views: '3.1K'
},
{
  id: 'kafka-event-driven',
  title: 'Event-Driven Architecture with <span className="notranslate" translate="no">Apache Kafka</span>: A Practical Guide',
  excerpt: 'Consumer groups, partition strategies, and exactly-once semantics — everything I wish someone had told me before building my first <span className="notranslate" translate="no">Kafka</span> pipeline.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_176d5f03b-1774025936648.png",
  category: '<span className="notranslate" translate="no">Architecture</span>',
  readTime: '10 min read',
  date: 'April 3, 2026',
  featured: false,
  tags: ['<span className="notranslate" translate="no">Kafka</span>', '<span className="notranslate" translate="no">Node.js</span>', '<span className="notranslate" translate="no">Events</span>', '<span className="notranslate" translate="no">Streaming</span>'],
  views: '2.8K'
},
{
  id: 'spring-security-jwt',
  title: '<span className="notranslate" translate="no">Spring Security</span> + <span className="notranslate" translate="no">JWT</span>: Beyond the Basics',
  excerpt: 'Token blacklisting, refresh token rotation, <span className="notranslate" translate="no">RSA</span> key pairs, and multi-tenant auth — advanced patterns for production <span className="notranslate" translate="no">Spring Boot</span> applications.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_12c649517-1768588576636.png",
  category: '<span className="notranslate" translate="no">Security</span>',
  readTime: '14 min read',
  date: 'March 12, 2026',
  featured: false,
  tags: ['<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">Security</span>', '<span className="notranslate" translate="no">JWT</span>', '<span className="notranslate" translate="no">OAuth2</span>'],
  views: '5.7K'
},
{
  id: 'docker-production',
  title: '<span className="notranslate" translate="no">Docker</span> in Production: Lessons from 3 Years of Running Containers',
  excerpt: 'Multi-stage builds, non-root users, health checks, graceful shutdown, and secrets management — the <span className="notranslate" translate="no">Docker</span> practices that actually matter in production.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_132581045-1768411950099.png",
  category: '<span className="notranslate" translate="no">DevOps</span>',
  readTime: '9 min read',
  date: 'February 8, 2026',
  featured: false,
  tags: ['<span className="notranslate" translate="no">Docker</span>', '<span className="notranslate" translate="no">DevOps</span>', '<span className="notranslate" translate="no">Linux</span>', '<span className="notranslate" translate="no">Production</span>'],
  views: '3.9K'
},
{
  id: 'redis-patterns',
  title: '<span className="notranslate" translate="no">Redis</span> Patterns Every Backend Engineer Should Know',
  excerpt: 'Beyond simple caching: distributed locks, rate limiters, pub/sub, leaderboards, and session stores — practical <span className="notranslate" translate="no">Redis</span> patterns with real code examples.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_145e538b1-1767524051205.png",
  category: '<span className="notranslate" translate="no">Backend</span>',
  readTime: '11 min read',
  date: 'January 20, 2026',
  featured: false,
  tags: ['<span className="notranslate" translate="no">Redis</span>', '<span className="notranslate" translate="no">Caching</span>', '<span className="notranslate" translate="no">Performance</span>', '<span className="notranslate" translate="no">Node.js</span>'],
  views: '4.5K'
},
{
  id: 'microservices-monolith',
  title: 'When NOT to Use <span className="notranslate" translate="no">Microservices</span> (And What to Do Instead)',
  excerpt: 'A honest look at the hidden costs of <span className="notranslate" translate="no">microservices</span>: distributed tracing overhead, data consistency challenges, and why a well-structured monolith often wins.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_17d3cc50f-1772101988273.png",
  category: '<span className="notranslate" translate="no">Architecture</span>',
  readTime: '7 min read',
  date: 'November 18, 2025',
  featured: false,
  tags: ['<span className="notranslate" translate="no">Architecture</span>', '<span className="notranslate" translate="no">Microservices</span>', '<span className="notranslate" translate="no">Monolith</span>'],
  views: '6.1K'
}];


const categoryColors: Record<string, string> = {
  Architecture: 'tag-badge',
  Database: 'tag-badge-accent',
  Backend: 'tag-badge-success',
  DevOps: 'tag-badge',
  Security: 'tag-badge'
};

export default function BlogContent() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ?
  articles :
  articles.filter((a) => a.category === activeCategory);

  const featured = articles.find((a) => a.featured);
  const nonFeatured = filtered.filter((a) => !a.featured || activeCategory !== 'All');

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16">
          
          <div className="flex items-center gap-3 mb-4">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors notranslate" translate="no">Home</Link>
            <span className="text-border">/</span>
            <span className="text-sm text-foreground notranslate" translate="no">Blog</span>
          </div>
          <span className="section-label notranslate" translate="no">Engineering Blog</span>
          <h1 className="section-headline mt-3 text-foreground">
            Deep dives into
            <span className="text-gradient-primary notranslate" translate="no"> backend engineering</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Practical articles on <span className="notranslate" translate="no">API design</span>, <span className="notranslate" translate="no">database optimization</span>, <span className="notranslate" translate="no">distributed systems</span>, and production-grade backend development. Written from real-world experience.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-8">
            {[
            { label: '<span className="notranslate" translate="no">Articles</span>', value: articles.length.toString() },
            { label: '<span className="notranslate" translate="no">Total Reads</span>', value: '37K+' },
            { label: '<span className="notranslate" translate="no">Topics</span>', value: '6' }].
            map((s) =>
            <div key={s.label} className="flex items-baseline gap-2">
                <span className="text-2xl font-800 text-gradient-primary notranslate" translate="no">{s.value}</span>
                <span className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: s.label }} />
              </div>
            )}
          </div>
        </motion.div>

        {/* Featured Article (only when showing All) */}
        {activeCategory === 'All' && featured &&
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-12">
          
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4 notranslate" translate="no">Featured Article</p>
            <Link href="/blog" className="group block project-card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <AppImage
                  src={featured.image}
                  alt="Server room with dramatic blue LED lighting, dark atmospheric data center with rack servers in shadow"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority />
                  
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/60 lg:block hidden" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent lg:hidden" />
                </div>
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="featured-badge notranslate" translate="no">Featured</span>
                    <span className={categoryColors[featured.category]} dangerouslySetInnerHTML={{ __html: featured.category }} />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-700 text-foreground leading-tight mb-4 group-hover:text-primary transition-colors" dangerouslySetInnerHTML={{ __html: featured.title }} />
                  <p className="text-muted-foreground leading-relaxed mb-6" dangerouslySetInnerHTML={{ __html: featured.excerpt }} />
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featured.tags.map((tag) =>
                  <span key={tag} className="tag-badge notranslate" translate="no" dangerouslySetInnerHTML={{ __html: tag }} />
                  )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground pt-4 border-t border-border/30">
                    <span className="notranslate" translate="no">{featured.date}</span>
                    <span>·</span>
                    <span className="notranslate" translate="no">{featured.readTime}</span>
                    <span>·</span>
                    <span className="notranslate" translate="no">👁 {featured.views} views</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        }

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10">
          
          {categories.map((cat) =>
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-600 transition-all duration-300 ${
            activeCategory === cat ?
            'bg-primary text-primary-foreground' :
            'bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted'}`
            }
            style={activeCategory === cat ? { boxShadow: '0 0 20px rgba(59,130,246,0.3)' } : {}}>
            
              <span dangerouslySetInnerHTML={{ __html: cat }} />
              {cat !== 'All' &&
            <span className="ml-1.5 text-xs opacity-60 notranslate" translate="no">
                  ({articles.filter((a) => a.category === cat).length})
                </span>
            }
            </button>
          )}
        </motion.div>

        {/* Articles Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {nonFeatured.map((article, i) =>
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}>
              
                <Link href="/blog" className="group project-card flex flex-col h-full block">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <AppImage
                    src={article.image}
                    alt={`Dark tech environment illustration for ${article.title} — atmospheric blue-toned server or code visualization`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw" />
                  
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`${categoryColors[article.category]} text-xs`} dangerouslySetInnerHTML={{ __html: article.category }} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <h3 className="font-700 text-foreground text-base leading-tight group-hover:text-primary transition-colors" dangerouslySetInnerHTML={{ __html: article.title }} />
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3" dangerouslySetInnerHTML={{ __html: article.excerpt }} />
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 3).map((tag) =>
                  <span key={tag} className="tag-badge text-xs notranslate" translate="no" dangerouslySetInnerHTML={{ __html: tag }} />
                  )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground pt-3 border-t border-border/30">
                      <span className="notranslate" translate="no">{article.date}</span>
                      <span>·</span>
                      <span className="notranslate" translate="no">{article.readTime}</span>
                      <span className="ml-auto notranslate" translate="no">👁 {article.views}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 glass-card p-10 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(6,182,212,0.05) 100%)' }}>
          
          <div className="text-4xl mb-4">📬</div>
          <h3 className="text-2xl font-700 text-foreground mb-3 notranslate" translate="no">Stay updated</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            New articles on <span className="notranslate" translate="no">backend engineering</span>, <span className="notranslate" translate="no">system design</span>, and <span className="notranslate" translate="no">performance optimization</span> — delivered when they&apos;re ready, not on a schedule.
          </p>
          <Link href="/#contact" className="btn-primary inline-flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="notranslate" translate="no">Get in touch</span>
          </Link>
        </motion.div>
      </div>
    </div>);

}