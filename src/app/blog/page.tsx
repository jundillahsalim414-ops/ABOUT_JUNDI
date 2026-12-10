import BlogContent from '@/app/blog/components/BlogContent';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engineering Blog',
  description: 'Deep dives into backend engineering, API design, database optimization, distributed systems, and production-grade backend development.',
};

export default function BlogPage() {
  return <BlogContent />;
}