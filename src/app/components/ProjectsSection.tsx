'use client';
import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

interface Project {
  id: string;
  title: string;
  desc: string;
  image: string;
  tags: string[];
  stack: string[];
  featured: boolean;
  status: 'Production' | 'Open Source' | 'In Progress';
  github?: string;
  demo?: string;
  category: string[];
}

const projects: Project[] = [
{
  id: 'api-gateway',
  title: 'Distributed <span className="notranslate" translate="no">API Gateway</span>',
  desc: 'High-performance <span className="notranslate" translate="no">API gateway</span> built with <span className="notranslate" translate="no">Spring Boot</span> handling 2M+ daily requests. Features <span className="notranslate" translate="no">JWT</span> auth, rate limiting, circuit breakers, and real-time analytics dashboard.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_121cefef1-1773946818247.png",
  tags: ['<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">Redis</span>', '<span className="notranslate" translate="no">PostgreSQL</span>', '<span className="notranslate" translate="no">Docker</span>'],
  stack: ['<span className="notranslate" translate="no">Java</span>', '<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">Redis</span>', '<span className="notranslate" translate="no">PostgreSQL</span>', '<span className="notranslate" translate="no">Docker</span>', '<span className="notranslate" translate="no">AWS</span>'],
  featured: true,
  status: 'Production',
  github: 'https://github.com',
  demo: 'https://demo.example.com',
  category: ['<span className="notranslate" translate="no">Java</span>', '<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">API</span>', '<span className="notranslate" translate="no">Database</span>']
},
{
  id: 'auth-service',
  title: 'Microservices <span className="notranslate" translate="no">Auth Service</span>',
  desc: '<span className="notranslate" translate="no">OAuth2</span> + <span className="notranslate" translate="no">JWT</span> authentication microservice with <span className="notranslate" translate="no">Spring Security</span>. Supports <span className="notranslate" translate="no">SSO</span>, <span className="notranslate" translate="no">MFA</span>, role-based access control, and audit logging.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d1e884c6-1778107610282.png",
  tags: ['<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">OAuth2</span>', '<span className="notranslate" translate="no">PostgreSQL</span>', '<span className="notranslate" translate="no">Docker</span>'],
  stack: ['<span className="notranslate" translate="no">Java</span>', '<span className="notranslate" translate="no">Spring Security</span>', '<span className="notranslate" translate="no">PostgreSQL</span>', '<span className="notranslate" translate="no">Docker</span>', '<span className="notranslate" translate="no">Redis</span>'],
  featured: false,
  status: 'Open Source',
  github: 'https://github.com',
  category: ['<span className="notranslate" translate="no">Java</span>', '<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">API</span>']
},
{
  id: 'incentive-engine',
  title: '<span className="notranslate" translate="no">Incentive Engine</span> Platform',
  desc: 'Scalable incentive management platform for calculating commissions, rewards, and performance-based incentives in real-time. Features configurable rules engine, campaign management, payout processing, approval workflows, and analytics dashboard.',
  image: "/assets/images/images.png",
  tags: ['<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">Oracle</span>', '<span className="notranslate" translate="no">Redis</span>', '<span className="notranslate" translate="no">Kafka</span>'],
  stack: [
    '<span className="notranslate" translate="no">Java</span>',
    '<span className="notranslate" translate="no">Spring Boot</span>',
    '<span className="notranslate" translate="no">Oracle Database</span>',
    '<span className="notranslate" translate="no">Redis</span>',
    '<span className="notranslate" translate="no">Kafka</span>',
    '<span className="notranslate" translate="no">Docker</span>',
    '<span className="notranslate" translate="no">AWS</span>'
  ],
  featured: true,
  status: 'Production',
  github: 'https://github.com',
  demo: 'https://demo.example.com',
  category: ['<span className="notranslate" translate="no">Java</span>', '<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">Fintech</span>', '<span className="notranslate" translate="no">API</span>', '<span className="notranslate" translate="no">Database</span>']
},
{
  id: 'karang-taruna-08',
  title: '<span className="notranslate" translate="no">Karang Taruna 08</span>',
  desc: 'A digital home for <span className="notranslate" translate="no">Karang Taruna 08</span>, presenting the community identity and shared information in one clear place.',
  image: '/assets/images/images.png',
  tags: ['<span className="notranslate" translate="no">Community</span>', '<span className="notranslate" translate="no">Organization</span>', '<span className="notranslate" translate="no">Web</span>'],
  stack: [],
  featured: false,
  status: 'Production',
  demo: 'https://karang-taruna-08.vercel.app/',
  category: ['<span className="notranslate" translate="no">Web</span>'],
},
{
  id: 'portofolio-yesha',
  title: '<span className="notranslate" translate="no">Portofolio Yesha</span>',
  desc: 'A personal portfolio for <span className="notranslate" translate="no">Yesha</span>, bringing profile, selected work, and contact information into a responsive presentation.',
  image: '/assets/images/images.png',
  tags: ['<span className="notranslate" translate="no">Portfolio</span>', '<span className="notranslate" translate="no">Personal Brand</span>', '<span className="notranslate" translate="no">Web</span>'],
  stack: [],
  featured: false,
  status: 'Production',
  demo: 'https://portofolio-yesha.vercel.app/',
  category: ['<span className="notranslate" translate="no">Web</span>'],
},
{
  id: 'brielle-shop',
  title: '<span className="notranslate" translate="no">Brielle Shop</span>',
  desc: 'An online storefront for <span className="notranslate" translate="no">Brielle Shop</span>, presenting apparel and product information in a focused shopping experience.',
  image: '/assets/images/no_image.png',
  tags: ['<span className="notranslate" translate="no">E-commerce</span>', '<span className="notranslate" translate="no">Online Store</span>', '<span className="notranslate" translate="no">Web</span>'],
  stack: [],
  featured: false,
  status: 'Production',
  demo: 'https://brielleshop.vercel.app/',
  category: ['<span className="notranslate" translate="no">Web</span>'],
},
{
  id: 'web-handover-v2',
  title: '<span className="notranslate" translate="no">Web Handover V2</span>',
  desc: 'A handover-focused web application intended to keep transfer context and work information easier to review between collaborators.',
  image: '/assets/images/images.png',
  tags: ['<span className="notranslate" translate="no">Handover</span>', '<span className="notranslate" translate="no">Workflow</span>', '<span className="notranslate" translate="no">Web</span>'],
  stack: [],
  featured: false,
  status: 'Production',
  demo: 'https://webhandoverv2.vercel.app',
  category: ['<span className="notranslate" translate="no">Web</span>'],
}];


const filterTabs = ['All', '<span className="notranslate" translate="no">Java</span>', '<span className="notranslate" translate="no">Spring Boot</span>', '<span className="notranslate" translate="no">Node</span>', '<span className="notranslate" translate="no">API</span>', '<span className="notranslate" translate="no">Database</span>', '<span className="notranslate" translate="no">Web</span>'];

const statusColors: Record<string, string> = {
  'Production': 'tag-badge-success',
  'Open Source': 'tag-badge-accent',
  'In Progress': 'tag-badge'
};

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const filtered = activeFilter === 'All' ?
  projects :
  projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12">
          
          <span className="section-label">Projects</span>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-3">
            <h2 className="section-headline text-foreground">
              Built around the request.
              <span className="text-gradient-primary"> Ready for reality.</span>
            </h2>
            <Link href="/#projects" className="text-sm font-600 text-primary hover:text-accent transition-colors flex items-center gap-1">
              View all projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
            A selection of backend work shaped by clear contracts, deliberate data flow, and operational reliability.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10">
          
          {filterTabs.map((tab) =>
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-2 rounded-full text-sm font-600 transition-all duration-300 ${
            activeFilter === tab ?
            'bg-primary text-primary-foreground shadow-lg' :
            'bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted'}`
            }
            style={activeFilter === tab ? { boxShadow: '0 0 20px rgba(59,130,246,0.3)' } : {}}>
            
              <span dangerouslySetInnerHTML={{ __html: tab }} />
            </button>
          )}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            
            {filtered.map((project, i) =>
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="project-card group flex flex-col">
              
                {/* Image */}
                <div className="relative overflow-hidden h-48">
                  <AppImage
                  src={project.image}
                  alt={`${project.title} preview screenshot showing backend architecture`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  {project.featured &&
                <div className="absolute top-3 left-3">
                      <span className="featured-badge notranslate" translate="no">⭐ Featured</span>
                    </div>
                }
                  <div className="absolute top-3 right-3">
                    <span className={`${statusColors[project.status]} notranslate`} translate="no">{project.status}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1 gap-4">
                  <div>
                  <h3 className="font-700 text-foreground text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
                    <span dangerouslySetInnerHTML={{ __html: project.title }} />
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: project.desc }} />
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) =>
                  <span key={tag} className="tag-badge" dangerouslySetInnerHTML={{ __html: tag }} />
                  )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 mt-auto pt-2 border-t border-border/30">
                    {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-600 text-muted-foreground hover:text-foreground transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span className="notranslate" translate="no">GitHub</span>
                    </a>
                    )}
                    {project.demo &&
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-600 text-muted-foreground hover:text-accent transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        <span className="notranslate" translate="no">Live Demo</span>
                      </a>
                  }
                    <Link href={`/project-detail/${project.id}`} className="flex items-center gap-1.5 text-xs font-600 text-primary hover:text-accent transition-colors ml-auto">
                      <span className="notranslate" translate="no">Architecture</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>);

}