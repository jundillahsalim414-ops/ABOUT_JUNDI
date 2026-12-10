import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const footerLinks = [
  { label: '<span className="notranslate" translate="no">Projects</span>', href: '#projects' },
  { label: '<span className="notranslate" translate="no">Experience</span>', href: '#experience' },
  { label: '<span className="notranslate" translate="no">Blog</span>', href: '/blog' },
  { label: '<span className="notranslate" translate="no">Contact</span>', href: '#contact' },
  { label: '<span className="notranslate" translate="no">Privacy</span>', href: '#' },
];

const socialLinks = [
  { label: '<span className="notranslate" translate="no">GitHub</span>', href: 'https://github.com', icon: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
  { label: '<span className="notranslate" translate="no">LinkedIn</span>', href: 'https://linkedin.com', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
  { label: '<span className="notranslate" translate="no">Twitter</span>', href: 'https://twitter.com', icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Arc Browser Split Pattern */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Left: Logo + tagline */}
           <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <AppLogo size={28} />
              <span className="font-display font-700 text-sm tracking-tight notranslate" translate="no">
                <span className="text-gradient-primary">Backend</span>
                <span className="text-foreground">Folio</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground max-w-xs notranslate" translate="no">
              Building scalable systems, one endpoint at a time.
            </p>
          </div>

          {/* Right: Links + Social */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks?.map((link) => (
                link?.href?.startsWith('#') ? (
                  <a key={link?.label} href={link?.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" dangerouslySetInnerHTML={{ __html: link?.label }} />
                ) : (
                  <Link key={link?.label} href={link?.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" dangerouslySetInnerHTML={{ __html: link?.label }} />
                )
              ))}
            </nav>
            <div className="flex items-center gap-3">
              {socialLinks?.map((s) => (
                <a
                  key={s?.label}
                  href={s?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s?.label}
                  className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-300 text-muted-foreground"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d={s?.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/20 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground notranslate" translate="no">
            © 2026 JundiFolio. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground notranslate" translate="no">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}