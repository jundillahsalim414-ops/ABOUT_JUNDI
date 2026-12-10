'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', popular: true },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩', popular: true },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', popular: true },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', popular: true },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', popular: true, rtl: true },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', popular: true },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', popular: true },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', popular: true },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', flag: '🇩🇰' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk', flag: '🇳🇴' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', flag: '🇫🇮' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', flag: '🇨🇿' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', flag: '🇭🇺' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', flag: '🇷🇴' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български', flag: '🇧🇬' },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', flag: '🇭🇷' },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina', flag: '🇸🇰' },
  { code: 'sr', name: 'Serbian', nativeName: 'Српски', flag: '🇷🇸' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', flag: '🇺🇦' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱', rtl: true },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', flag: '🇮🇷', rtl: true },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
];

export default function LanguageSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLang, setActiveLang] = useState('en');
  const sidebarRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const pendingLanguageTimeoutRef = useRef<number | null>(null);
  const languageApplyAttemptRef = useRef(0);

  const popularLanguages = LANGUAGES.filter(l => l.popular);
  const otherLanguages = LANGUAGES.filter(l => !l.popular);

  const filteredPopular = popularLanguages.filter(l =>
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.nativeName.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredOther = otherLanguages.filter(l =>
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.nativeName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentLang = LANGUAGES.find(l => l.code === activeLang) || LANGUAGES[0];

  useEffect(() => {
    const saved = localStorage.getItem('jundifolio-lang');
    if (saved) {
      setActiveLang(saved);
      applyLanguage(saved);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => searchRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => () => {
    languageApplyAttemptRef.current += 1;
    if (pendingLanguageTimeoutRef.current !== null) {
      window.clearTimeout(pendingLanguageTimeoutRef.current);
    }
  }, []);

  const applyLanguage = (langCode: string) => {
    if (typeof window === 'undefined') return;

    const cookieValue = `/en/${langCode}`;
    const maxAge = 'max-age=31536000; SameSite=Lax';
    document.cookie = `googtrans=${cookieValue}; path=/; ${maxAge}`;
    document.cookie = `googtrans=${cookieValue}; path=/; domain=${window.location.hostname}; ${maxAge}`;
    
    localStorage.setItem('jundifolio-lang', langCode);
    setActiveLang(langCode);
    
    const html = document.documentElement;
    html.setAttribute('lang', langCode);
    
    const rtlLangs = ['ar', 'he', 'fa'];
    if (rtlLangs.includes(langCode)) {
      html.setAttribute('dir', 'rtl');
    } else {
      html.setAttribute('dir', 'ltr');
    }

    languageApplyAttemptRef.current += 1;
    const attemptId = languageApplyAttemptRef.current;
    if (pendingLanguageTimeoutRef.current !== null) {
      window.clearTimeout(pendingLanguageTimeoutRef.current);
      pendingLanguageTimeoutRef.current = null;
    }

    const startedAt = Date.now();
    const fallbackKey = `jundifolio-translate-fallback:${langCode}`;
    const applyToWidget = () => {
      if (attemptId !== languageApplyAttemptRef.current) return;

      const select = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
      if (select) {
        select.value = langCode;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        sessionStorage.removeItem(fallbackKey);
        pendingLanguageTimeoutRef.current = null;
        return;
      }

      if (Date.now() - startedAt < 3000) {
        pendingLanguageTimeoutRef.current = window.setTimeout(applyToWidget, 150);
        return;
      }

      if (sessionStorage.getItem(fallbackKey) !== 'used') {
        sessionStorage.setItem(fallbackKey, 'used');
        window.location.reload();
      } else {
        sessionStorage.removeItem(fallbackKey);
      }
      pendingLanguageTimeoutRef.current = null;
    };

    applyToWidget();
  };

  const handleLanguageSelect = (langCode: string) => {
    applyLanguage(langCode);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleReset = () => {
    applyLanguage('en');
    setIsOpen(false);
    setSearchQuery('');
  };

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={toggleSidebar}
        className="relative flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0B1224]/80 backdrop-blur-xl border border-primary/30 hover:border-primary/50 hover:bg-[#0B1224] transition-all duration-300 text-sm font-medium text-foreground"
        aria-label={`Current language: ${currentLang.nativeName}. Click to change language.`}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
      >
        <span className="text-lg" role="img" aria-hidden="true">{currentLang.flag}</span>
        <span className="notranslate font-mono text-xs uppercase tracking-wider hidden sm:inline-block" translate="no">{currentLang.code.toUpperCase()}</span>
        <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      </button>

      {/* Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={sidebarRef}
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full z-50 w-full max-w-sm bg-[#070D1D]/95 backdrop-blur-md border-l border-primary/20 shadow-[0_0_60px_rgba(37,99,235,0.15)] flex flex-col overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Language selection"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-primary/20">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-700 text-foreground">Language</h3>
                    <p className="text-xs text-muted-foreground">Select your preferred language</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                  aria-label="Close language panel"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Search */}
              <div className="p-4 border-b border-primary/10">
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    ref={searchRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search languages..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted/30 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 text-sm"
                    aria-label="Search languages"
                  />
                </div>
              </div>

              {/* Language List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Current Language */}
                <div className="glass-card p-3 border-primary/30">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" role="img" aria-hidden="true">{currentLang.flag}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-600 text-foreground notranslate" translate="no">{currentLang.nativeName}</p>
                      <p className="text-xs text-muted-foreground notranslate" translate="no">{currentLang.name}</p>
                    </div>
                    <span className="px-2 py-1 text-xs font-mono bg-primary/20 text-primary rounded-full notranslate" translate="no">Active</span>
                  </div>
                </div>

                {/* Popular Languages */}
                {filteredPopular.length > 0 && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3 notranslate" translate="no">Popular</p>
                    <div className="space-y-1.5">
                      {filteredPopular.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => handleLanguageSelect(lang.code)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                            activeLang === lang.code
                              ? 'bg-primary/15 border border-primary/30'
                              : 'hover:bg-muted/30 hover:border-border/50 border border-transparent'
                          }`}
                          style={lang.rtl ? { direction: 'rtl' } : {}}
                        >
                          <span className="text-xl" role="img" aria-hidden="true">{lang.flag}</span>
                          <div className="flex-1 min-w-0 text-left">
                            <p className="font-600 text-foreground notranslate" translate="no">{lang.nativeName}</p>
                            <p className="text-xs text-muted-foreground notranslate" translate="no">{lang.name}</p>
                          </div>
                          {activeLang === lang.code && (
                            <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M20 6L9 17l-5-5" />
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* All Languages */}
                {filteredOther.length > 0 && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3 notranslate" translate="no">All Languages</p>
                    <div className="space-y-1.5">
                      {filteredOther.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => handleLanguageSelect(lang.code)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                            activeLang === lang.code
                              ? 'bg-primary/15 border border-primary/30'
                              : 'hover:bg-muted/30 hover:border-border/50 border border-transparent'
                          }`}
                          style={lang.rtl ? { direction: 'rtl' } : {}}
                        >
                          <span className="text-xl" role="img" aria-hidden="true">{lang.flag}</span>
                          <div className="flex-1 min-w-0 text-left">
                            <p className="font-600 text-foreground notranslate" translate="no">{lang.nativeName}</p>
                            <p className="text-xs text-muted-foreground notranslate" translate="no">{lang.name}</p>
                          </div>
                          {activeLang === lang.code && (
                            <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M20 6L9 17l-5-5" />
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* No results */}
                {(filteredPopular.length === 0 && filteredOther.length === 0) && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="notranslate" translate="no">No languages found matching "{searchQuery}"</p>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="p-4 border-t border-primary/10 flex flex-col gap-2">
                <button
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-muted/30 border border-border/50 text-sm font-600 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span className="notranslate" translate="no">Reset to Original (English)</span>
                </button>
                <p className="text-center text-xs text-muted-foreground/60 notranslate" translate="no">
                  Powered by Google Translate
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}