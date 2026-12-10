'use client';
import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const contactInfo = [
  { icon: '📧', label: 'Email', value: '<span className="notranslate" translate="no">jundijundy255@gmail.com</span>', href: 'mailto:jundijundy255@gmail.com' },
  { icon: '💼', label: 'LinkedIn', value: '<span className="notranslate" translate="no">linkedin.com/in/jundillahsalim</span>', href: 'https://linkedin.com' },
  { icon: '🐙', label: 'GitHub', value: '<span className="notranslate" translate="no">github.com/jundillahsalim</span>', href: 'https://github.com' },
  { icon: '💬', label: 'WhatsApp', value: '<span className="notranslate" translate="no">+62 838-1641-2616</span>', href: 'https://wa.me/6283816412616' },
  { icon: '📍', label: 'Location', value: '<span className="notranslate" translate="no">Bandung, Jawa Barat</span>', href: null },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label notranslate" translate="no">Contact</span>
          <h2 className="section-headline mt-3 text-foreground">
            Let&apos;s make the
            <span className="text-gradient-primary notranslate" translate="no"> next system work.</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Have a backend challenge, product idea, or role in mind? Let&apos;s talk through the constraints and shape a sound solution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div className="glass-card p-6">
              <h3 className="font-700 text-foreground mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                Available for work
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-sm font-600 text-foreground hover:text-primary transition-colors truncate block" dangerouslySetInnerHTML={{ __html: item.value }} />
                      ) : (
                        <p className="text-sm font-600 text-foreground" dangerouslySetInnerHTML={{ __html: item.value }} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="map-placeholder h-48 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">🗺️</div>
                <p className="text-sm text-muted-foreground notranslate" translate="no">Bandung, Jawa Barat</p>
                <p className="text-xs text-muted-foreground/60 mt-1 notranslate" translate="no">UTC+7 (WIB)</p>
              </div>
              {/* Grid decoration */}
              <div className="absolute inset-0 grid-pattern opacity-50" />
              <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 70%)' }} />
            </div>

            {/* Response Time */}
            <div className="glass-card p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-success/10 border border-success/20 flex items-center justify-center text-lg flex-shrink-0">⚡</div>
              <div>
                <p className="text-sm font-700 text-foreground notranslate" translate="no">Fast response</p>
                <p className="text-xs text-muted-foreground notranslate" translate="no">Usually reply within 24 hours</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                >
                  <span className="text-5xl">✅</span>
                  <h3 className="font-700 text-foreground text-xl notranslate" translate="no">Message sent!</h3>
                  <p className="text-muted-foreground text-sm notranslate" translate="no">I&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-600 text-muted-foreground mb-2 block uppercase tracking-wider notranslate" translate="no">Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="contact-input"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-600 text-muted-foreground mb-2 block uppercase tracking-wider notranslate" translate="no">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="contact-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-600 text-muted-foreground mb-2 block uppercase tracking-wider notranslate" translate="no">Subject</label>
                    <input
                      type="text"
                      required
                      placeholder="Project inquiry / Full-time role / Consulting"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="contact-input"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-600 text-muted-foreground mb-2 block uppercase tracking-wider notranslate" translate="no">Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about your project, timeline, and what you're looking to build..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="contact-input resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    <span className="notranslate" translate="no">Send Message</span>
                  </button>
                  <p className="text-xs text-muted-foreground text-center notranslate" translate="no">Your information is kept private. No spam, ever.</p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}