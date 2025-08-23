'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, MapPin, Clock, DollarSign, Star, Users, Calendar, Award, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'
import { searchCourses, setFilters, clearFilters } from '@/lib/redux/slices/coursesSlice'
import { STUDY_COUNTRIES, STUDY_LEVELS, STUDY_FIELDS } from '@/lib/constants'

const CoursesPage = () => {
  const dispatch = useAppDispatch()
  const { searchResults, isLoading, filters } = useAppSelector((state) => state.courses)

  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('relevance')

  // Initialize search when component mounts
  useEffect(() => {
    dispatch(searchCourses({}))
  }, [dispatch])

  const handleSearch = () => {
    const searchFilters = {
      ...filters,
      keywords: searchTerm
    }
    dispatch(searchCourses(searchFilters))
  }

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value || undefined }
    dispatch(setFilters(newFilters))
    dispatch(searchCourses(newFilters))
  }

  const handleClearFilters = () => {
    dispatch(clearFilters())
    setSearchTerm('')
    dispatch(searchCourses({}))
  }

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30">
              Discover Your Future
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Find Your Perfect Study Program
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed mb-8">
              Explore thousands of courses from top universities worldwide.
              Your journey to global education starts here.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {[
                { number: '10,000+', label: 'Courses Available' },
                { number: '500+', label: 'Universities' },
                { number: '25+', label: 'Countries' },
                { number: '$50M+', label: 'Scholarships' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="text-2xl lg:text-3xl font-bold">{stat.number}</div>
                  <div className="text-blue-200 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters Section */}
      <section className="py-8 bg-white shadow-sm sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="space-y-4">
            {/* Main Search */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search for courses, universities, or fields of study..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-10 py-6 text-lg border-2 border-gray-200 focus:border-blue-500"
                />
              </div>
              <Button
                onClick={handleSearch}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg"
              >
                Search
              </Button>
              <Button
                onClick={() => setShowFilters(!showFilters)}
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg border-2"
              >
                <Filter className="mr-2 h-5 w-5" />
                Filters
                <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </Button>
            </div>

            {/* Advanced Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-gray-50 rounded-xl border-2 border-gray-200">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                      <Select onValueChange={(value) => handleFilterChange('country', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Any Country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">Any Country</SelectItem>
                          {STUDY_COUNTRIES.map((country) => (
                            <SelectItem key={country.code} value={country.name}>
                              {country.flag} {country.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Study Level</label>
                      <Select onValueChange={(value) => handleFilterChange('level', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Any Level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">Any Level</SelectItem>
                          {STUDY_LEVELS.map((level) => (
                            <SelectItem key={level.value} value={level.value}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Field of Study</label>
                      <Select onValueChange={(value) => handleFilterChange('field', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Any Field" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">Any Field</SelectItem>
                          {STUDY_FIELDS.map((field) => (
                            <SelectItem key={field} value={field}>
                              {field}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="relevance">Relevance</SelectItem>
                          <SelectItem value="tuition-low">Tuition: Low to High</SelectItem>
                          <SelectItem value="tuition-high">Tuition: High to Low</SelectItem>
                          <SelectItem value="duration">Duration</SelectItem>
                          <SelectItem value="rating">Highest Rated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="md:col-span-2 lg:col-span-4 flex gap-4">
                      <Button
                        onClick={handleClearFilters}
                        variant="outline"
                        className="flex-1"
                      >
                        Clear All Filters
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Active Filters */}
            {(filters.country || filters.level || filters.field || searchTerm) && (
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-gray-600">Active filters:</span>
                {searchTerm && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => setSearchTerm('')}>
                    Search: "{searchTerm}" ×
                  </Badge>
                )}
                {filters.country && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => handleFilterChange('country', '')}>
                    Country: {filters.country} ×
                  </Badge>
                )}
                {filters.level && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => handleFilterChange('level', '')}>
                    Level: {filters.level} ×
                  </Badge>
                )}
                {filters.field && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => handleFilterChange('field', '')}>
                    Field: {filters.field} ×
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Results Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {isLoading ? 'Searching...' : `${searchResults?.total || 0} Programs Found`}
              </h2>
              <p className="text-gray-600 mt-1">
                Discover your perfect study program from our curated selection
              </p>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-200 rounded-3xl h-64"></div>
                  <div className="mt-4 space-y-2">
                    <div className="bg-gray-200 rounded h-4 w-3/4"></div>
                    <div className="bg-gray-200 rounded h-4 w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Results Grid */}
          {!isLoading && searchResults && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {searchResults.courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-0 shadow-lg overflow-hidden">
                    {/* Course Image */}
                    <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
                      <div className="absolute inset-0 flex items-center justify-center text-white">
                        <div className="text-center">
                          <div className="text-4xl mb-2">🎓</div>
                          <div className="text-lg font-semibold">{course.level}</div>
                        </div>
                      </div>

                      {/* Badges */}
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-white/90 text-gray-800">
                          {course.level}
                        </Badge>
                      </div>

                      {course.scholarshipAvailable && (
                        <Badge className="absolute top-4 right-4 bg-green-500 text-white">
                          💰 Scholarship
                        </Badge>
                      )}

                      {/* Country Flag */}
                      <div className="absolute bottom-4 right-4 text-2xl">
                        {STUDY_COUNTRIES.find(c => c.name === course.country)?.flag || '🌍'}
                      </div>
                    </div>

                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="outline" className="text-xs">
                          {course.field}
                        </Badge>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">4.8</span>
                        </div>
                      </div>

                      <CardTitle className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {course.title}
                      </CardTitle>

                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{course.university.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0">
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {course.description}
                      </p>

                      {/* Key Info */}
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span className="font-medium">
                            {course.tuitionFee ?
                              formatCurrency(course.tuitionFee, course.currency || 'USD') :
                              'Contact for fees'
                            }
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-blue-600" />
                          <span>Available</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-purple-600" />
                          <span>{course.startDate || 'Rolling'}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Award className="h-4 w-4 text-orange-600" />
                          <span>{course.country}</span>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {course.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {course.tags.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{course.tags.length - 2}
                          </Badge>
                        )}
                      </div>

                      {/* Requirements Preview */}
                      <div className="space-y-1 mb-6">
                        <h4 className="text-sm font-semibold text-gray-900">Entry Requirements:</h4>
                        {course.entryRequirements.slice(0, 2).map((req, idx) => (
                          <div key={idx} className="flex items-center text-xs text-gray-600">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                            {req}
                          </div>
                        ))}
                        {course.entryRequirements.length > 2 && (
                          <div className="text-xs text-gray-500">
                            +{course.entryRequirements.length - 2} more requirements
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-3">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                          View Details & Apply
                        </Button>
                        <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-50">
                          Save for Later
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {/* No Results */}
          {!isLoading && searchResults && searchResults.courses.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Programs Found</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                We couldn't find any programs matching your criteria.
                Try adjusting your filters or search terms.
              </p>
              <Button onClick={handleClearFilters} variant="outline">
                Clear All Filters
              </Button>
            </div>
          )}

          {/* Pagination would go here */}
          {searchResults && searchResults.courses.length > 0 && (
            <div className="flex justify-center mt-12">
              <div className="flex items-center space-x-4">
                <Button variant="outline" disabled>
                  Previous
                </Button>
                <span className="text-sm text-gray-600">
                  Page 1 of {Math.ceil((searchResults.total || 0) / 10)}
                </span>
                <Button variant="outline" disabled>
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default CoursesPage
