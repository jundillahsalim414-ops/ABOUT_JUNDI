'use client';

import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '@/app/components/HeroSection';
import AboutSection from '@/app/components/AboutSection';
import ProjectsSection from '@/app/components/ProjectsSection';
import TechStackSection from '@/app/components/TechStackSection';
import ExperienceSection from '@/app/components/ExperienceSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import GitHubSection from '@/app/components/GitHubSection';
import BlogPreviewSection from '@/app/components/BlogPreviewSection';
import FAQSection from '@/app/components/FAQSection';
import ContactSection from '@/app/components/ContactSection';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TechStackSection />
      <ExperienceSection />
      <TestimonialsSection />
      <GitHubSection />
      <BlogPreviewSection />
      <FAQSection />
      <ContactSection />
    </motion.div>
  );
}