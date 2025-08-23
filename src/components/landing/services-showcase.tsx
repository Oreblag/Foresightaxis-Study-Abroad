'use client'

import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, FileText, Briefcase, Send, Globe, Shield, Star, Users } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const ServicesShowcase = () => {
  const services = [
    {
      icon: GraduationCap,
      title: 'Study Abroad Guidance',
      description: 'Complete university selection and application support with personalized counseling.',
      features: ['University Matching', 'Application Support', 'Document Prep', 'Interview Coaching'],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      link: '/services/study-abroad',
      stats: '2,500+ Students Placed'
    },
    {
      icon: FileText,
      title: 'Visa Assistance',
      description: 'Expert visa application support with 95% approval rate across all countries.',
      features: ['Visa Documentation', 'Application Support', 'Interview Prep', 'Status Tracking'],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      link: '/services/visa-assistance',
      stats: '95% Approval Rate'
    },
    {
      icon: Briefcase,
      title: 'Career Placement',
      description: 'Job placement assistance with top global companies after graduation.',
      features: ['Career Counseling', 'Resume Building', 'Job Matching', 'Interview Training'],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      link: '/services/career-placement',
      stats: '1,800+ Job Placements'
    },
    {
      icon: Send,
      title: 'Scholarship Support',
      description: 'Find and apply for scholarships worth millions of dollars worldwide.',
      features: ['Scholarship Search', 'Application Assistance', 'Essay Writing', 'Deadline Management'],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
      link: '/services/scholarships',
      stats: '$50M+ Available'
    },
  ]

  const achievements = [
    {
      icon: Users,
      title: '2,500+',
      subtitle: 'Students Placed',
      description: 'Successfully placed students in top universities worldwide'
    },
    {
      icon: Globe,
      title: '25+',
      subtitle: 'Countries',
      description: 'Study destinations across North America, Europe, and Asia'
    },
    {
      icon: Shield,
      title: '95%',
      subtitle: 'Visa Success',
      description: 'Industry-leading visa approval rate'
    },
    {
      icon: Star,
      title: '4.9/5',
      subtitle: 'Student Rating',
      description: 'Exceptional service quality and satisfaction'
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-orange-100 text-orange-700 hover:bg-orange-200">
            Our Services
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Support for Your
            <span className="text-orange-600"> Global Education Journey</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            From university selection to career placement, we provide end-to-end support
            to make your study abroad dreams a reality.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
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
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <Badge className={`${service.bgColor} ${service.textColor} mb-2`}>
                    {service.stats}
                  </Badge>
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
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-orange-600 group-hover:text-white group-hover:border-orange-600 transition-colors"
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

        {/* Achievements Section */}
        <motion.div
          className="bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl p-8 lg:p-12 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              Trusted by Students Worldwide
            </h3>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Our track record speaks for itself. Join thousands of successful students
              who have achieved their international education goals with us.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold mb-2">
                  {achievement.title}
                </div>
                <div className="text-lg font-semibold text-orange-100 mb-2">
                  {achievement.subtitle}
                </div>
                <div className="text-sm text-orange-200">
                  {achievement.description}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-xl"
            >
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Process Section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            How We Make It Happen
          </h3>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Our proven 4-step process ensures your success from application to graduation and beyond.
          </p>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'Free initial assessment of your goals and profile' },
              { step: '02', title: 'Planning', description: 'Customized roadmap with university and program selection' },
              { step: '03', title: 'Application', description: 'Complete application and visa assistance' },
              { step: '04', title: 'Success', description: 'Ongoing support until job placement' },
            ].map((process, index) => (
              <motion.div
                key={process.step}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                    {process.step}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{process.title}</h4>
                  <p className="text-gray-600">{process.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-orange-300 to-red-300 -translate-x-8" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <Button
              asChild
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-6 text-lg rounded-xl"
            >
              <Link href="/contact">
                Start Your Journey Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesShowcase