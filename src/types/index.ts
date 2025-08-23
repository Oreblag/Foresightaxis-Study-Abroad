// Base types
export interface BaseEntity {
    id: string
    createdAt: string
    updatedAt: string
  }
  
  // Course and Program types
  export interface Course extends BaseEntity {
    title: string
    description: string
    duration: string
    level: 'undergraduate' | 'masters' | 'phd' | 'bootcamp' | 'certificate'
    field: string
    university: University
    country: string
    tuitionFee?: number
    currency?: string
    scholarshipAvailable: boolean
    entryRequirements: string[]
    applicationDeadline?: string
    startDate?: string
    image?: string
    tags: string[]
  }
  
  export interface University extends BaseEntity {
    name: string
    country: string
    city: string
    website: string
    ranking?: number
    description: string
    image?: string
    accreditations: string[]
  }
  
  // Search and Filter types
  export interface SearchFilters {
    country?: string
    level?: string
    field?: string
    minFee?: number
    maxFee?: number
    scholarshipOnly?: boolean
    startDate?: string
    keywords?: string
  }
  
  export interface SearchResults {
    courses: Course[]
    total: number
    page: number
    limit: number
  }
  
  // Blog types
  export interface BlogPost extends BaseEntity {
    title: string
    slug: string
    excerpt: string
    content: string
    author: Author
    featuredImage?: string
    tags: string[]
    category: BlogCategory
    publishedAt: string
    readTime: number
    isPublished: boolean
  }
  
  export interface Author extends BaseEntity {
    name: string
    bio: string
    avatar?: string
    email: string
  }
  
  export interface BlogCategory extends BaseEntity {
    name: string
    slug: string
    description: string
  }
  
  // Placement and Success Story types
  export interface Placement extends BaseEntity {
    studentName: string
    course: string
    university: string
    country: string
    placementType: 'study' | 'job' | 'internship'
    companyName?: string
    position?: string
    testimonial?: string
    image?: string
    graduationYear: number
  }
  
  // Contact and Support types
  export interface ContactForm {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
    serviceInterest?: string[]
  }
  
  export interface FAQ extends BaseEntity {
    question: string
    answer: string
    category: string
    isPublished: boolean
  }
  
  // Service types
  export interface Service extends BaseEntity {
    title: string
    description: string
    shortDescription: string
    features: string[]
    icon: string
    category: 'study-abroad' | 'visa-assistance' | 'career-guidance' | 'application-support'
    image?: string
  }
  
  // Navigation types
  export interface NavItem {
    title: string
    href: string
    description?: string
    items?: NavItem[]
  }
  
  // API Response types
  export interface ApiResponse<T> {
    data: T
    message: string
    success: boolean
    pagination?: {
      page: number
      limit: number
      total: number
      totalPages: number
    }
  }
  
  export interface ApiError {
    message: string
    code: string
    status: number
  }
  
  // UI State types
  export interface UIState {
    isLoading: boolean
    error: string | null
    activeModal: string | null
    sidebarOpen: boolean
    theme: 'light' | 'dark' | 'system'
  }
  
  // Form validation types
  export interface FormErrors {
    [key: string]: string | undefined
  }
  
  export interface FormState<T> {
    data: T
    errors: FormErrors
    isSubmitting: boolean
    isValid: boolean
  }
  
  // Animation and Layout types
  export interface AnimationConfig {
    duration: number
    delay?: number
    ease?: string
  }
  
  export interface PageSection {
    id: string
    title: string
    component: React.ComponentType
    props?: Record<string, unknown>
  }