'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
  {
    name: '<span className="notranslate" translate="no">Sarah Chen</span>',
    role: '<span className="notranslate" translate="no">CTO</span>',
    company: '<span className="notranslate" translate="no">CloudSystems Co.</span>',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    quote: 'Alex architected our entire event-driven backend from scratch. The system now handles 2 million daily events with 99.97% uptime. His deep understanding of distributed systems is exceptional — he doesn\'t just write code, he thinks in systems.',
    rating: 5
  },
  {
    name: '<span className="notranslate" translate="no">Marcus Thompson</span>',
    role: '<span className="notranslate" translate="no">VP Engineering</span>',
    company: '<span className="notranslate" translate="no">ScaleUp Labs</span>',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    quote: 'Led our monolith-to-microservices migration flawlessly. Alex has a rare combination of technical depth and communication clarity. He reduced our database load by 70% and delivered everything ahead of schedule.',
    rating: 5
  },
  {
    name: '<span className="notranslate" translate="no">Priya Nair</span>',
    role: '<span className="notranslate" translate="no">Product Manager</span>',
    company: '<span className="notranslate" translate="no">TechStart Inc.</span>',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1fef13a37-1765398715335.png',
    quote: 'Working with Alex was a game-changer for our API infrastructure. He optimized queries that had been slow for years and built documentation so thorough that onboarding new engineers became effortless.',
    rating: 5
  },
  {
    name: '<span className="notranslate" translate="no">James Okafor</span>',
    role: '<span className="notranslate" translate="no">Founder & CEO</span>',
    company: '<span className="notranslate" translate="no">DataBridge Ltd.</span>',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    quote: 'Alex built our entire backend in 3 months — API gateway, auth service, analytics pipeline. The code quality is pristine. Every endpoint is documented, every edge case handled. I\'d hire him again in a heartbeat.',
    rating: 5
  }
];


export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials?.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          
          <span className="section-label notranslate" translate="no">Testimonials</span>
          <h2 className="section-headline mt-3 text-foreground">
            What colleagues
            <span className="text-gradient-primary notranslate" translate="no"> say</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}>
          
          {/* Main Testimonial Card */}
          <div className="testimonial-card p-8 sm:p-10 mb-6 relative overflow-hidden">
            {/* Quote Mark */}
            <div className="absolute top-6 right-8 text-8xl font-serif text-primary/10 leading-none select-none">"</div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials?.[current]?.rating })?.map((_, i) =>
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                  )}
                </div>

                <blockquote className="text-lg sm:text-xl text-foreground/90 leading-relaxed mb-8 font-medium italic">
                  &ldquo;{testimonials?.[current]?.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30">
                    <AppImage
                      src={testimonials?.[current]?.avatar}
                      alt={`${testimonials?.[current]?.name} professional headshot`}
                      width={56}
                      height={56}
                      className="object-cover w-full h-full" />
                    
                  </div>
                  <div>
                    <p className="font-700 text-foreground" dangerouslySetInnerHTML={{ __html: testimonials?.[current]?.name }} />
                    <p className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: `${testimonials?.[current]?.role} · ${testimonials?.[current]?.company}` }} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-3">
            {testimonials?.map((_, i) =>
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
              i === current ? 'w-8 h-2 bg-primary' : 'w-2 h-2 bg-muted hover:bg-muted-foreground'}`
              }
              aria-label={`Testimonial ${i + 1}`} />

            )}
          </div>

          {/* All Avatars Row */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials?.map((t, i) =>
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full overflow-hidden border-2 ${
              i === current ? 'border-primary w-12 h-12' : 'border-border/40 w-10 h-10 opacity-50 hover:opacity-80'}`
              }>
              
                <AppImage
                src={t?.avatar}
                alt={`${t?.name} avatar`}
                width={48}
                height={48}
                className="object-cover w-full h-full" />
              
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>);

}