'use client';
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const articles = [
{
  id: 'designing-api-gateways',
  title: 'Designing <span className="notranslate" translate="no">API Gateways</span> That Scale to Millions of Requests',
  excerpt: 'A deep dive into rate limiting strategies, circuit breaker patterns, and distributed tracing — lessons learned from building a gateway handling 2M+ daily requests.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cb33bce6-1778362160255.png",
  category: '<span className="notranslate" translate="no">Architecture</span>',
  readTime: '12 min read',
  date: 'June 28, 2026',
  featured: true,
  tags: ['<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">API Design</span>', '<span className="notranslate" translate="no">Microservices</span>']
},
{
  id: 'postgresql-performance',
  title: '<span className="notranslate" translate="no">PostgreSQL</span> Query Optimization: From 8s to 80ms',
  excerpt: 'How I used <span className="notranslate" translate="no">EXPLAIN ANALYZE</span>, partial indexes, and query rewriting to cut a critical reporting query from 8 seconds to 80 milliseconds.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ebe7723b-1773549370824.png",
  category: '<span className="notranslate" translate="no">Database</span>',
  readTime: '8 min read',
  date: 'May 15, 2026',
  featured: false,
  tags: ['<span className="notranslate" translate="no">PostgreSQL</span>', '<span className="notranslate" translate="no">Performance</span>']
},
{
  id: 'kafka-event-driven',
  title: 'Event-Driven Architecture with <span className="notranslate" translate="no">Apache Kafka</span>: A Practical Guide',
  excerpt: 'Consumer groups, partition strategies, and exactly-once semantics — everything I wish someone had told me before building my first <span className="notranslate" translate="no">Kafka</span> pipeline.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_176d5f03b-1774025936648.png",
  category: '<span className="notranslate" translate="no">Backend</span>',
  readTime: '10 min read',
  date: 'April 3, 2026',
  featured: false,
  tags: ['<span className="notranslate" translate="no">Kafka</span>', '<span className="notranslate" translate="no">Node.js</span>', '<span className="notranslate" translate="no">Events</span>']
}];


const categoryColors: Record<string, string> = {
  Architecture: 'tag-badge',
  Database: 'tag-badge-accent',
  Backend: 'tag-badge-success'
};

export default function BlogPreviewSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <section id="blog" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          
          <div>
            <span className="section-label">Blog</span>
            <h2 className="section-headline mt-3 text-foreground">
              Field notes on
              <span className="text-gradient-primary"> system design.</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">
              Practical observations on shaping APIs, data, and distributed services for the long run.
            </p>
          </div>
          <Link href="/blog" className="text-sm font-600 text-primary hover:text-accent transition-colors flex items-center gap-1">
            Browse all notes
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Featured Article */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3">
            
            <Link href="/blog" className="group block project-card overflow-hidden h-full">
              <div className="relative h-64 overflow-hidden">
                <AppImage
                  src={featured.image}
                  alt="Server rack in dark data center with blue LED lighting, atmospheric low-key environment"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority />
                
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="featured-badge notranslate" translate="no">Featured</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className={categoryColors[featured.category]} dangerouslySetInnerHTML={{ __html: featured.category }} />
                  <span className="text-xs text-muted-foreground notranslate" translate="no">{featured.readTime}</span>
                  <span className="text-xs text-muted-foreground notranslate" translate="no">{featured.date}</span>
                </div>
                <h3 className="font-700 text-foreground text-xl leading-tight mb-3 group-hover:text-primary transition-colors" dangerouslySetInnerHTML={{ __html: featured.title }} />
                <p className="text-sm text-muted-foreground leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: featured.excerpt }} />
                <div className="flex flex-wrap gap-1.5">
                  {featured.tags.map((tag) =>
                  <span key={tag} className="tag-badge notranslate" translate="no" dangerouslySetInnerHTML={{ __html: tag }} />
                  )}
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Article List */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {rest.map((article, i) =>
            <motion.div
              key={article.id}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}>
              
                <Link href="/blog" className="group glass-card-hover p-5 flex gap-4 items-start">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <AppImage
                    src={article.image}
                    alt={`Dark atmospheric tech background for ${article.title} article`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="80px" />
                  
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`${categoryColors[article.category]} text-xs`} dangerouslySetInnerHTML={{ __html: article.category }} />
                      <span className="text-xs text-muted-foreground notranslate" translate="no">{article.readTime}</span>
                    </div>
                    <h3 className="font-700 text-foreground text-sm leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-2" dangerouslySetInnerHTML={{ __html: article.title }} />
                    <p className="text-xs text-muted-foreground notranslate" translate="no">{article.date}</p>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card p-5 flex flex-col items-center text-center gap-3"
              style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(6,182,212,0.05))' }}>
              
              <span className="text-3xl">✍️</span>
              <p className="text-sm font-600 text-foreground">More engineering deep-dives</p>
              <p className="text-xs text-muted-foreground">Covering <span className="notranslate" translate="no">APIs</span>, <span className="notranslate" translate="no">databases</span>, cloud architecture, and performance engineering.</p>
              <Link href="/blog" className="btn-primary text-xs py-2 px-5">
                <span className="notranslate" translate="no">Read All Articles</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>);

}