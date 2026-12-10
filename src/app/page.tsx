'use client';

import React from 'react';
import { motion } from 'framer-motion';
import CinematicHeroSection from '@/app/components/CinematicHeroSection';
import AboutSection from '@/app/components/AboutSection';
import ProjectsSection from '@/app/components/ProjectsSection';
import TechStackSection from '@/app/components/TechStackSection';
import ExperienceSection from '@/app/components/ExperienceSection';
import GitHubSection from '@/app/components/GitHubSection';
import BlogPreviewSection from '@/app/components/BlogPreviewSection';
import FAQSection from '@/app/components/FAQSection';
import ContactSection from '@/app/components/ContactSection';
import PortfolioHud from '@/app/components/PortfolioHud';

export default function HomePage() {
  return (
    <div className="portfolio-page">
      <PortfolioHud />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="portfolio-sections"
      >
        <CinematicHeroSection />
        <AboutSection />
        <ProjectsSection />
        <TechStackSection />
        <ExperienceSection />
        <GitHubSection />
        <BlogPreviewSection />
        <FAQSection />
        <ContactSection />
      </motion.div>
    </div>
  );
}