'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Clock, User, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'
import { fetchFeaturedPosts } from '@/lib/redux/slices/blogSlice'

const BlogPreview = () => {
  const dispatch = useAppDispatch()
  const { featuredPosts, isLoading } = useAppSelector((state) => state.blog)

  useEffect(() => {
    dispatch(fetchFeaturedPosts())
  }, [dispatch])

  // Fallback data in case the store is empty
  const defaultPosts = [
    {
      id: '1',
      title: 'Complete Guide to Studying Abroad in 2024',
      slug: 'complete-guide-studying-abroad-2024',
      excerpt: 'Everything you need to know about studying abroad, from choosing the right country to visa applications and cultural adaptation.',
      content: '',
      author: {
        id: 'author-1',
        name: 'Sarah Johnson',
        bio: 'Education Consultant',
        avatar: '/images/authors/sarah.jpg',
        email: 'sarah@foresightaxis.com',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      featuredImage: '/images/blog/studying-abroad-guide.jpg',
      tags: ['Study Abroad', 'Education', 'Student Life'],
      category: {
        id: 'cat-1',
        name: 'Study Abroad',
        slug: 'study-abroad',
        description: 'Articles about studying in foreign countries',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      publishedAt: '2024-08-15T10:00:00Z',
      readTime: 8,
      isPublished: true,
      createdAt: '2024-08-15T10:00:00Z',
      updatedAt: '2024-08-15T10:00:00Z',
    },
    {
      id: '2',
      title: 'Top Scholarships for International Students 2024',
      slug: 'top-scholarships-international-students-2024',
      excerpt: 'Discover the best scholarship opportunities available for international students this year, including application tips and deadlines.',
      content: '',
      author: {
        id: 'author-2',
        name: 'Michael Chen',
        bio: 'Scholarship Advisor',
        avatar: '/images/authors/michael.jpg',
        email: 'michael@foresightaxis.com',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      featuredImage: '/images/blog/scholarships-2024.jpg',
      tags: ['Scholarships', 'Financial Aid', 'Education Funding'],
      category: {
        id: 'cat-2',
        name: 'Scholarships',
        slug: 'scholarships',
        description: 'Information about scholarships and financial aid',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      publishedAt: '2024-08-10T14:30:00Z',
      readTime: 6,
      isPublished: true,
      createdAt: '2024-08-10T14:30:00Z',
      updatedAt: '2024-08-10T14:30:00Z',
    },
    {
      id: '3',
      title: 'Student Visa Application Process: A Step-by-Step Guide',
      slug: 'student-visa-application-process-guide',
      excerpt: 'Navigate the complex student visa application process with our comprehensive guide covering all major study destinations.',
      content: '',
      author: {
        id: 'author-3',
        name: 'Emily Rodriguez',
        bio: 'Visa Specialist',
        avatar: '/images/authors/emily.jpg',
        email: 'emily@foresightaxis.com',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      featuredImage: '/images/blog/visa-guide.jpg',
      tags: ['Visa', 'Immigration', 'Legal'],
      category: {
        id: 'cat-3',
        name: 'Visa Guide',
        slug: 'visa-guide',
        description: 'Visa and immigration information',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      publishedAt: '2024-08-05T09:15:00Z',
      readTime: 10,
      isPublished: true,
      createdAt: '2024-08-05T09:15:00Z',
      updatedAt: '2024-08-05T09:15:00Z',
    },
  ]

  const postsToShow = featuredPosts.length > 0 ? featuredPosts : defaultPosts

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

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
          <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-200">
            Latest Insights
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Stay Informed with Our
            <span className="text-orange-600"> Expert Insights</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Get the latest updates on study abroad trends, scholarship opportunities,
            visa changes, and success stories from our expert team.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {postsToShow.slice(0, 3).map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-0 shadow-lg overflow-hidden">
                {/* Featured Image */}
                <div className="relative h-48 bg-gradient-to-br from-orange-400 via-red-400 to-yellow-400 overflow-hidden">
                  {/* Placeholder for blog image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-red-400 to-yellow-400 flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-4xl mb-2">📖</div>
                      <div className="text-sm font-semibold">{post.category.name}</div>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <Badge className="absolute top-4 left-4 bg-white/90 text-gray-800 hover:bg-white">
                    {post.category.name}
                  </Badge>

                  {/* Reading Time */}
                  <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded-md text-xs flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {post.readTime} min
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="space-y-3">
                    {/* Author and Date */}
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Avatar className="w-6 h-6">
                          <AvatarImage src={post.author.avatar} alt={post.author.name} />
                          <AvatarFallback className="text-xs">
                            {post.author.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span>{post.author.name}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(post.publishedAt)}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-orange-600 transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                    {post.tags.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{post.tags.length - 2}
                      </Badge>
                    )}
                  </div>

                  {/* Read More Button */}
                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-orange-600 group-hover:text-white group-hover:border-orange-600 transition-colors"
                  >
                    <Link href={`/blog/${post.slug}`}>
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Blog Posts */}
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
            <Link href="/blog">
              View All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl p-8 lg:p-12 text-white text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Never Miss an Update
          </h3>
          <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest study abroad insights,
            scholarship alerts, and success stories delivered to your inbox.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-4 py-3 rounded-xl text-gray-900 border-0 focus:ring-2 focus:ring-white/50 outline-none"
              />
            </div>
            <Button
              className="bg-white text-orange-600 hover:bg-gray-100 px-6 py-3 rounded-xl font-semibold"
            >
              Subscribe
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <p className="text-sm text-orange-200 mt-4">
            Join 10,000+ students staying informed about their education journey
          </p>
        </motion.div>

        {/* Blog Categories */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Explore by Category
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'Study Abroad', slug: 'study-abroad', icon: '🎓', count: 25 },
              { name: 'Scholarships', slug: 'scholarships', icon: '💰', count: 18 },
              { name: 'Visa Guide', slug: 'visa-guide', icon: '📋', count: 12 },
              { name: 'Career Advice', slug: 'career-advice', icon: '💼', count: 15 },
              { name: 'Student Life', slug: 'student-life', icon: '🌟', count: 20 },
              { name: 'Success Stories', slug: 'success-stories', icon: '🏆', count: 30 },
            ].map((category, index) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={`/blog?category=${category.slug}`}
                  className="flex items-center space-x-2 bg-white rounded-xl px-4 py-3 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 hover:border-orange-200 group"
                >
                  <span className="text-xl">{category.icon}</span>
                  <span className="font-medium text-gray-900 group-hover:text-orange-600 transition-colors">
                    {category.name}
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    {category.count}
                  </Badge>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BlogPreview