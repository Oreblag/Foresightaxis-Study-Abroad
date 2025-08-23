'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight, MapPin, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      program: 'MSc Data Science',
      university: 'University of Edinburgh',
      country: 'United Kingdom',
      year: '2023',
      rating: 5,
      image: '/images/testimonials/sarah.jpg',
      quote: "Foresight Axis made my dream of studying at Edinburgh a reality. Their team guided me through every step, from university selection to visa approval. I couldn't have done it without their expertise and support.",
      achievement: 'Graduated with Distinction',
      currentRole: 'Data Scientist at Microsoft',
      flag: '🇬🇧'
    },
    {
      id: 2,
      name: 'Michael Chen',
      program: 'MBA',
      university: 'University of Toronto',
      country: 'Canada',
      year: '2024',
      rating: 5,
      image: '/images/testimonials/michael.jpg',
      quote: "The scholarship assistance was incredible. Foresight Axis helped me secure a $40,000 scholarship that covered most of my tuition. Their expertise in finding the right opportunities is unmatched.",
      achievement: '$40,000 Scholarship Secured',
      currentRole: 'Product Manager at Shopify',
      flag: '🇨🇦'
    },
    {
      id: 3,
      name: 'Priya Patel',
      program: 'BSc Computer Science',
      university: 'MIT',
      country: 'United States',
      year: '2022',
      rating: 5,
      image: '/images/testimonials/priya.jpg',
      quote: "From the initial consultation to landing my first job, Foresight Axis was with me every step of the way. Their career placement program helped me secure a position at Google right after graduation.",
      achievement: 'Placed at Google',
      currentRole: 'Software Engineer at Google',
      flag: '🇺🇸'
    },
    {
      id: 4,
      name: 'James Wilson',
      program: 'Masters in Engineering',
      university: 'University of Melbourne',
      country: 'Australia',
      year: '2023',
      rating: 5,
      image: '/images/testimonials/james.jpg',
      quote: "The visa process seemed daunting until I worked with Foresight Axis. Their team handled everything professionally, and I got my student visa approved in just 3 weeks. Exceptional service!",
      achievement: '3-Week Visa Approval',
      currentRole: 'Engineering Consultant',
      flag: '🇦🇺'
    },
    {
      id: 5,
      name: 'Fatima Al-Rashid',
      program: 'PhD in Medicine',
      university: 'Karolinska Institute',
      country: 'Sweden',
      year: '2024',
      rating: 5,
      image: '/images/testimonials/fatima.jpg',
      quote: "Pursuing a PhD in Sweden was my dream, and Foresight Axis made it happen. They helped me navigate the complex application process and even assisted with finding housing. Truly comprehensive support.",
      achievement: 'Full PhD Scholarship',
      currentRole: 'Research Fellow',
      flag: '🇸🇪'
    },
  ]

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index)
  }

  const currentData = testimonials[currentTestimonial]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-green-100 text-green-700 hover:bg-green-200">
            Success Stories
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What Our Students Say About
            <span className="text-orange-600"> Their Journey</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Join thousands of successful students who have achieved their international education goals with our guidance.
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 relative overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-red-400" />
                </div>

                {/* Quote Icon */}
                <div className="absolute top-8 right-8 w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <Quote className="h-8 w-8 text-orange-600" />
                </div>

                <div className="grid lg:grid-cols-3 gap-8 items-center relative z-10">
                  {/* Student Info */}
                  <div className="text-center lg:text-left space-y-6">
                    <div className="flex flex-col items-center lg:items-start">
                      <Avatar className="w-24 h-24 mb-4 ring-4 ring-orange-100">
                        <AvatarImage src={currentData.image} alt={currentData.name} />
                        <AvatarFallback className="bg-orange-600 text-white text-xl font-bold">
                          {currentData.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>

                      <h3 className="text-2xl font-bold text-gray-900">{currentData.name}</h3>

                      <div className="flex items-center space-x-2 text-orange-600 font-semibold">
                        <GraduationCap className="h-4 w-4" />
                        <span>{currentData.program}</span>
                      </div>

                      <div className="flex items-center space-x-2 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{currentData.university}</span>
                        <span className="text-xl">{currentData.flag}</span>
                      </div>

                      <div className="flex space-x-1">
                        {[...Array(currentData.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>

                    {/* Achievement Badge */}
                    <Badge className="bg-green-100 text-green-700 px-4 py-2">
                      ✨ {currentData.achievement}
                    </Badge>

                    {/* Current Role */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="text-sm text-gray-600 mb-1">Currently</div>
                      <div className="font-semibold text-gray-900">{currentData.currentRole}</div>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="lg:col-span-2 space-y-6">
                    <blockquote className="text-xl lg:text-2xl text-gray-700 leading-relaxed italic">
                      "{currentData.quote}"
                    </blockquote>

                    <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                      <div className="text-sm text-gray-500">
                        Graduated in {currentData.year}
                      </div>
                      <div className="text-sm text-gray-500">
                        {currentData.country}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full w-12 h-12 p-0 bg-white shadow-lg hover:shadow-xl z-10"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full w-12 h-12 p-0 bg-white shadow-lg hover:shadow-xl z-10"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-orange-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Statistics */}
        <motion.div
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { value: '4.9/5', label: 'Average Rating' },
            { value: '2,500+', label: 'Happy Students' },
            { value: '25+', label: 'Countries' },
            { value: '95%', label: 'Success Rate' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="p-6 bg-white rounded-2xl shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-3xl font-bold text-orange-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection