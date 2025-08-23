'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Clock, MapPin, DollarSign, Star, Users, Calendar, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const FeaturedPrograms = () => {
  const featuredPrograms = [
    {
      id: 1,
      title: 'MSc Data Science',
      university: 'University of Edinburgh',
      country: 'United Kingdom',
      duration: '12 months',
      level: 'Masters',
      tuition: '£28,000',
      rating: 4.9,
      students: 120,
      startDate: 'September 2024',
      scholarshipAvailable: true,
      image: '/images/programs/data-science.jpg',
      description: 'Advanced data science program with industry partnerships and guaranteed internship opportunities.',
      highlights: [
        'Industry-sponsored projects',
        'Guaranteed internship',
        'Post-graduation work visa',
        '95% job placement rate'
      ],
      tags: ['Data Science', 'Machine Learning', 'AI'],
      flag: '🇬🇧',
      popular: true,
    },
    {
      id: 2,
      title: 'MBA (Global Management)',
      university: 'University of Toronto',
      country: 'Canada',
      duration: '20 months',
      level: 'MBA',
      tuition: 'CAD 65,000',
      rating: 4.8,
      students: 85,
      startDate: 'January 2025',
      scholarshipAvailable: true,
      image: '/images/programs/mba.jpg',
      description: 'Comprehensive MBA program focused on global business management and leadership development.',
      highlights: [
        'Co-op work terms',
        'International exchange',
        'Alumni network 50,000+',
        'Average salary CAD 120,000'
      ],
      tags: ['Business', 'Management', 'Leadership'],
      flag: '🇨🇦',
      popular: false,
    },
    {
      id: 3,
      title: 'BSc Computer Science',
      university: 'Technical University of Munich',
      country: 'Germany',
      duration: '36 months',
      level: 'Bachelors',
      tuition: 'Free',
      rating: 4.7,
      students: 200,
      startDate: 'October 2024',
      scholarshipAvailable: false,
      image: '/images/programs/computer-science.jpg',
      description: 'Comprehensive computer science program taught in English with strong industry connections.',
      highlights: [
        'Tuition-free education',
        'English instruction',
        'Industry partnerships',
        'Work visa opportunities'
      ],
      tags: ['Computer Science', 'Software Engineering', 'Programming'],
      flag: '🇩🇪',
      popular: true,
    },
    {
      id: 4,
      title: 'Master of Engineering',
      university: 'University of Melbourne',
      country: 'Australia',
      duration: '24 months',
      level: 'Masters',
      tuition: 'AUD 47,000',
      rating: 4.8,
      students: 150,
      startDate: 'February 2025',
      scholarshipAvailable: true,
      image: '/images/programs/engineering.jpg',
      description: 'Advanced engineering program with cutting-edge research opportunities and industry exposure.',
      highlights: [
        'Research opportunities',
        'Industry projects',
        'Post-study work rights',
        'Pathway to PR'
      ],
      tags: ['Engineering', 'Technology', 'Innovation'],
      flag: '🇦🇺',
      popular: false,
    },
    {
      id: 5,
      title: 'AI & Machine Learning Bootcamp',
      university: 'Stanford Extended',
      country: 'United States',
      duration: '6 months',
      level: 'Certificate',
      tuition: 'USD 15,000',
      rating: 4.9,
      students: 50,
      startDate: 'Rolling admissions',
      scholarshipAvailable: true,
      image: '/images/programs/ai-bootcamp.jpg',
      description: 'Intensive AI and machine learning program designed for working professionals.',
      highlights: [
        'Evening & weekend classes',
        'Industry mentors',
        'Job placement assistance',
        'Silicon Valley network'
      ],
      tags: ['AI', 'Machine Learning', 'Bootcamp'],
      flag: '🇺🇸',
      popular: true,
    },
    {
      id: 6,
      title: 'Master in Finance',
      university: 'HEC Paris',
      country: 'France',
      duration: '16 months',
      level: 'Masters',
      tuition: '€42,000',
      rating: 4.8,
      students: 75,
      startDate: 'September 2024',
      scholarshipAvailable: true,
      image: '/images/programs/finance.jpg',
      description: 'Elite finance program with strong connections to investment banking and consulting firms.',
      highlights: [
        'Top 5 global ranking',
        'Investment banking track',
        'Consulting partnerships',
        'Average salary €85,000'
      ],
      tags: ['Finance', 'Investment', 'Consulting'],
      flag: '🇫🇷',
      popular: false,
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
            Featured Programs
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Discover Your Perfect
            <span className="text-orange-600"> Study Program</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Explore our handpicked selection of top-rated programs from world-renowned universities
            across multiple countries and disciplines.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredPrograms.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-0 shadow-lg overflow-hidden">
                {/* Image Section */}
                <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
                  {/* Placeholder for program image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🎓</div>
                      <div className="text-lg font-semibold">{program.level}</div>
                    </div>
                  </div>

                  {/* Popular Badge */}
                  {program.popular && (
                    <Badge className="absolute top-4 left-4 bg-orange-500 text-white hover:bg-orange-600">
                      🔥 Popular
                    </Badge>
                  )}

                  {/* Scholarship Badge */}
                  {program.scholarshipAvailable && (
                    <Badge className="absolute top-4 right-4 bg-green-500 text-white hover:bg-green-600">
                      💰 Scholarship
                    </Badge>
                  )}

                  {/* Country Flag */}
                  <div className="absolute bottom-4 right-4 text-2xl">
                    {program.flag}
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {program.level}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{program.rating}</span>
                    </div>
                  </div>

                  <CardTitle className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-orange-600 transition-colors">
                    {program.title}
                  </CardTitle>

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{program.university}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{program.duration}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {program.description}
                  </p>

                  {/* Key Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-medium">{program.tuition}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span>{program.students} students</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-purple-600" />
                      <span>{program.startDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-orange-600" />
                      <span>{program.country}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {program.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {program.tags.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{program.tags.length - 2}
                      </Badge>
                    )}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1 mb-6">
                    {program.highlights.slice(0, 2).map((highlight, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-600">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2" />
                        {highlight}
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Button
                      asChild
                      className="w-full bg-orange-600 hover:bg-orange-700 text-white group-hover:scale-105 transition-transform"
                    >
                      <Link href={`/courses/${program.id}`}>
                        View Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-orange-600 text-orange-600 hover:bg-orange-50"
                    >
                      <Link href="/contact">
                        Apply Now
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Programs */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white px-8 py-6 text-lg rounded-xl"
          >
            <Link href="/courses">
              View All Programs
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8 lg:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Featured Programs?
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every featured program is carefully selected based on academic excellence,
              career outcomes, and student satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { icon: Award, title: 'Top Rankings', description: 'QS World Rankings Top 100' },
              { icon: Users, title: 'High Demand', description: '95% Graduate Employment' },
              { icon: DollarSign, title: 'Scholarships', description: 'Up to 50% Tuition Coverage' },
              { icon: Star, title: 'Quality Assured', description: '4.8+ Student Rating' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="space-y-3"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto">
                  <feature.icon className="h-8 w-8 text-orange-600" />
                </div>
                <h4 className="font-bold text-gray-900">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedPrograms