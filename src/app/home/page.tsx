'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Play, CheckCircle, Globe, Shield, Award, Users, TrendingUp, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const HomePage = () => {
  const services = [
    {
      icon: BookOpen,
      title: 'Study Abroad Guidance',
      description: 'Complete university matching, applications, and enrollment support with personalized counseling.',
      features: ['University Selection', 'Application Support', 'Document Preparation', 'Interview Coaching'],
      link: '/services/study-abroad'
    },
    {
      icon: Shield,
      title: 'Visa Assistance',
      description: 'Expert visa application support with 95% approval rate across all major study destinations.',
      features: ['Visa Documentation', 'Application Filing', 'Interview Preparation', 'Status Tracking'],
      link: '/services/visa-assistance'
    },
    {
      icon: Award,
      title: 'Scholarship Support',
      description: 'Find and secure scholarships worth millions of dollars from universities worldwide.',
      features: ['Scholarship Search', 'Application Writing', 'Deadline Management', 'Success Tracking'],
      link: '/services/scholarships'
    },
    {
      icon: TrendingUp,
      title: 'Career Placement',
      description: 'Job placement assistance and career guidance for graduates with global companies.',
      features: ['Career Counseling', 'Resume Building', 'Interview Training', 'Job Matching'],
      link: '/services/career-placement'
    }
  ]

  const achievements = [
    { number: '2,500+', label: 'Students Placed', description: 'Successfully placed in top universities' },
    { number: '500+', label: 'Partner Universities', description: 'Across 25+ countries worldwide' },
    { number: '95%', label: 'Visa Success Rate', description: 'Industry-leading approval rate' },
    { number: '$50M+', label: 'Scholarships Secured', description: 'In funding for our students' }
  ]

  const whyChooseUs = [
    {
      title: 'Expert Guidance',
      description: 'Our certified counselors have 10+ years of experience in international education.',
      icon: Users
    },
    {
      title: 'Global Network',
      description: 'Partnerships with 500+ universities across 25 countries for maximum opportunities.',
      icon: Globe
    },
    {
      title: 'Proven Success',
      description: '95% visa approval rate and 92% job placement rate for our graduates.',
      icon: CheckCircle
    },
    {
      title: 'End-to-End Support',
      description: 'From application to graduation and job placement - we support you throughout.',
      icon: Shield
    }
  ]

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/patterns/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="bg-teal-600 text-white hover:bg-teal-700">
                Global Education Excellence
              </Badge>

              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Creating Lasting
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400"> Education Value</span>
                </h1>
                <p className="text-xl lg:text-2xl text-slate-300 font-medium">
                  with the right set of global education opportunities
                </p>
                <p className="text-lg text-slate-400 leading-relaxed max-w-lg">
                  We empower students worldwide to achieve their international education dreams through expert guidance, comprehensive support, and proven success strategies.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg">
                  <Link href="/contact" className="flex items-center">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-6 text-lg">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-400">2,500+</div>
                  <div className="text-sm text-slate-400">Students Placed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">25+</div>
                  <div className="text-sm text-slate-400">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">95%</div>
                  <div className="text-sm text-slate-400">Success Rate</div>
                </div>
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                {/* Main Chart/Visual */}
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur rounded-3xl p-8 border border-white/10">
                  <div className="aspect-[4/3] flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-24 h-24 bg-gradient-to-br from-teal-400 to-blue-400 rounded-full flex items-center justify-center mx-auto">
                        <Globe className="h-12 w-12 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold">Global Education Network</h3>
                      <p className="text-slate-300">Connecting dreams to opportunities worldwide</p>
                    </div>
                  </div>
                </div>

                {/* Floating Cards */}
                <motion.div
                  className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl p-4 w-48"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">95% Success Rate</div>
                      <div className="text-sm text-gray-600">Visa Approvals</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 w-48"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Award className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">500+ Universities</div>
                      <div className="text-sm text-gray-600">Global Partners</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div>
                <Badge className="mb-4 bg-orange-100 text-orange-700">About Us</Badge>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  Who We Are
                </h2>
              </div>

              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  <strong className="text-gray-900">Foresight Axis</strong> is a leading international education consultancy
                  committed to helping students worldwide optimize their educational journey and career advancement through
                  comprehensive guidance and innovative solutions.
                </p>

                <p>
                  Headquartered in Lagos, Nigeria, we have successfully placed students in top universities across
                  25+ countries, including the United States, United Kingdom, Canada, Australia, Germany, and many more.
                </p>

                <p>
                  We are proud to be one of the few education consultancies with a proven track record of 95% visa
                  approval rate and 92% job placement success. This demonstrates our unwavering commitment to
                  delivering exceptional results and ensuring our students' success.
                </p>

                <p>
                  We empower students of all backgrounds to achieve operational excellence through comprehensive
                  guidance, personalized support, and innovative educational solutions.
                </p>
              </div>

              <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700">
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* World Map Visual or Company Image */}
              <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto">
                    <Globe className="h-16 w-16 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Global Reach</h3>
                  <p className="text-gray-600">25+ Countries, 500+ Universities</p>
                </div>
              </div>

              {/* Achievement Stats */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.label}
                    className="bg-white rounded-2xl p-6 shadow-lg text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="text-2xl font-bold text-orange-600 mb-2">{achievement.number}</div>
                    <div className="text-sm font-semibold text-gray-900 mb-1">{achievement.label}</div>
                    <div className="text-xs text-gray-600">{achievement.description}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">Services</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              We offer a comprehensive suite of services designed to support your entire
              international education journey from application to career success.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-0 shadow-lg group">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors"
                    >
                      <Link href={service.link}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-green-100 text-green-700">Why Choose Us</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Excellence in Every Step
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our commitment to quality, innovation, and student success sets us apart
              in the international education consulting industry.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                className="text-center space-y-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="max-w-4xl mx-auto space-y-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold">
              Ready to Start Your Global Education Journey?
            </h2>
            <p className="text-xl text-orange-100 leading-relaxed">
              Join thousands of successful students who have achieved their international education dreams with our expert guidance.
              Get started today with a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-6 text-lg"
              >
                <Link href="/contact">
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-6 text-lg"
              >
                <Link href="/courses">
                  Browse Programs
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
