'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, ArrowRight, Users, Award, Globe, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      title: 'Your Gateway to Global Education',
      subtitle: 'Transform Your Future with World-Class Education',
      description: 'Join thousands of students who have achieved their dreams of studying abroad. We provide end-to-end support from university selection to visa assistance.',
      image: '/images/hero/study-abroad-1.jpg',
      buttonText: 'Start Your Journey',
      buttonLink: '/contact',
      stats: [
        { label: 'Students Placed', value: '2,500+' },
        { label: 'Universities', value: '500+' },
        { label: 'Countries', value: '25+' },
        { label: 'Success Rate', value: '95%' },
      ],
    },
    {
      id: 2,
      title: 'Scholarship Opportunities Await',
      subtitle: 'Unlock Funding for Your Education Dreams',
      description: 'Discover exclusive scholarship opportunities worth millions of dollars. Our expert team helps you find and apply for scholarships that match your profile.',
      image: '/images/hero/scholarships.jpg',
      buttonText: 'Find Scholarships',
      buttonLink: '/courses?scholarshipOnly=true',
      stats: [
        { label: 'Scholarships Available', value: '1,000+' },
        { label: 'Total Value', value: '$50M+' },
        { label: 'Success Rate', value: '85%' },
        { label: 'Average Award', value: '$25K' },
      ],
    },
    {
      id: 3,
      title: 'Career Success Guaranteed',
      subtitle: 'From Study to Employment',
      description: 'Our career placement program ensures you land your dream job after graduation. With partnerships across top companies worldwide.',
      image: '/images/hero/career-success.jpg',
      buttonText: 'View Placements',
      buttonLink: '/placements',
      stats: [
        { label: 'Job Placements', value: '1,800+' },
        { label: 'Average Salary', value: '$65K' },
        { label: 'Partner Companies', value: '200+' },
        { label: 'Placement Rate', value: '92%' },
      ],
    },
  ]

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 8000) // Change slide every 8 seconds

    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-400 via-red-400 to-yellow-400" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-orange-200 rounded-full opacity-20"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-16 h-16 bg-red-200 rounded-full opacity-20"
          animate={{
            y: [0, 15, 0],
            x: [0, -15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-40 left-20 w-12 h-12 bg-yellow-200 rounded-full opacity-20"
          animate={{
            y: [0, -25, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-200 px-4 py-2 text-sm font-medium">
                    🎓 Trusted by 2,500+ Students Worldwide
                  </Badge>
                </motion.div>

                {/* Title */}
                <div className="space-y-4">
                  <motion.h1
                    className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {slides[currentSlide].title}
                  </motion.h1>
                  <motion.h2
                    className="text-xl lg:text-2xl text-orange-600 font-semibold"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {slides[currentSlide].subtitle}
                  </motion.h2>
                </div>

                {/* Description */}
                <motion.p
                  className="text-lg text-gray-600 leading-relaxed max-w-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {slides[currentSlide].description}
                </motion.p>

                {/* Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-6 text-lg rounded-xl"
                  >
                    <Link href={slides[currentSlide].buttonLink}>
                      {slides[currentSlide].buttonText}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50 px-8 py-6 text-lg rounded-xl"
                  >
                    <Link href="/about">
                      <Play className="mr-2 h-5 w-5" />
                      Watch Our Story
                    </Link>
                  </Button>
                </motion.div>

                {/* Stats */}
                <motion.div
                  className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  {slides[currentSlide].stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-bold text-orange-600">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Image Side */}
          <div className="relative">
            <motion.div
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-gradient-to-br from-orange-400 via-red-400 to-yellow-400"
                >
                  {/* Placeholder for actual images */}
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <div className="text-center space-y-4">
                      <div className="text-6xl">🎓</div>
                      <div className="text-xl font-semibold">Study Abroad Success</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full opacity-80" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-400 rounded-full opacity-80" />
            </motion.div>

            {/* Floating Cards */}
            <motion.div
              className="absolute -top-6 -left-6 bg-white rounded-2xl shadow-xl p-4 w-48"
              initial={{ opacity: 0, x: -20, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">95% Success Rate</div>
                  <div className="text-sm text-gray-600">Student Visa Approval</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 w-48"
              initial={{ opacity: 0, x: 20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Award className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">$50M+ Available</div>
                  <div className="text-sm text-gray-600">In Scholarships</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="flex justify-center items-center space-x-4 mt-12">
          <Button
            variant="outline"
            size="sm"
            onClick={prevSlide}
            className="rounded-full w-10 h-10 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-orange-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={nextSlide}
            className="rounded-full w-10 h-10 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-orange-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-orange-600 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection