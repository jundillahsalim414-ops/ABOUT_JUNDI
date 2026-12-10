'use client';
import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'What backend technologies do you specialize in?',
    a: 'I specialize in Java/Spring Boot for enterprise-grade APIs, Laravel/PHP for rapid product development, and Node.js/Express for high-throughput services. On the database side: PostgreSQL, MySQL, MongoDB, and Redis. For infrastructure: Docker, AWS, and DigitalOcean.',
  },
  {
    q: 'Are you available for freelance or contract work?',
    a: 'Yes! I take on select freelance and contract projects, particularly for API development, microservices architecture, database optimization, and backend consulting. Reach out via the contact form with your project details.',
  },
  {
    q: 'What does your typical project engagement look like?',
    a: 'I start with a discovery call to understand requirements, then provide a technical proposal with architecture recommendations. Engagements typically run 1–6 months, with weekly check-ins and full documentation delivered at the end.',
  },
  {
    q: 'Do you work with startups or only enterprise clients?',
    a: 'Both. I enjoy the fast pace of startups (MVP to production in weeks) and the complexity of enterprise systems (distributed architecture, compliance, scale). The common thread is a focus on clean, maintainable code.',
  },
  {
    q: 'Can you help optimize an existing backend system?',
    a: 'Absolutely — this is one of my most requested services. I\'ve reduced query times by 60–80%, cut API response times from 800ms to under 150ms, and helped teams migrate from monoliths to microservices without downtime.',
  },
  {
    q: 'What is your approach to API security?',
    a: 'Security-first by default: JWT/OAuth2 authentication, rate limiting, input validation, SQL injection prevention, CORS policies, secrets management via environment variables, and regular dependency audits. I follow OWASP API Security Top 10.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label">FAQ</span>
          <h2 className="section-headline mt-3 text-foreground">
            A few questions.
            <span className="text-gradient-accent"> Clear answers.</span>
          </h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            How I approach backend work, collaboration, and the systems we build together.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs?.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="faq-item"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left gap-4"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-600 text-foreground text-sm sm:text-base">{faq?.q}</span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-6 rounded-full border border-border/60 flex items-center justify-center flex-shrink-0 text-muted-foreground"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16M4 12h16" />
                  </svg>
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-0">
                      <div className="h-px bg-border/40 mb-4" />
                      <p className="text-sm text-muted-foreground leading-relaxed">{faq?.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}