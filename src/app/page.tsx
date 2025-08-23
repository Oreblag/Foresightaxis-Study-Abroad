'use client'

import HeroSection from '@/components/landing/hero-section'
import ServicesShowcase from '@/components/landing/services-showcase'
import FeaturedPrograms from '@/components/landing/featured-programs'
import TestimonialsSection from '@/components/landing/testimonials-section'
import BlogPreview from '@/components/landing/blog-preview'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesShowcase />
      <FeaturedPrograms />
      <TestimonialsSection />
      <BlogPreview />
    </div>
  )
}