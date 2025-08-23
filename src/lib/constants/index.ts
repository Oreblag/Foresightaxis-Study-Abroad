// Navigation items
export const MAIN_NAV_ITEMS = [
    {
      title: 'Home',
      href: '/home',
      description: 'Return to homepage',
    },
    {
      title: 'Services',
      href: '/services',
      description: 'Our study abroad and placement services',
      items: [
        {
          title: 'Study Abroad Guidance',
          href: '/services/study-abroad',
          description: 'University matching and application support',
        },
        {
          title: 'Visa Assistance',
          href: '/services/visa-assistance',
          description: 'Complete visa application support',
        },
        {
          title: 'Career Placement',
          href: '/services/career-placement',
          description: 'Job placement after graduation',
        },
        {
          title: 'Scholarship Support',
          href: '/services/scholarships',
          description: 'Find and apply for scholarships',
        },
      ],
    },
    {
      title: 'Courses',
      href: '/courses',
      description: 'Browse available courses and programs',
      items: [
        {
          title: 'Undergraduate Programs',
          href: '/courses?level=undergraduate',
          description: 'Bachelor degree programs',
        },
        {
          title: 'Graduate Programs',
          href: '/courses?level=masters',
          description: 'Masters and PhD programs',
        },
        {
          title: 'Bootcamps & Certificates',
          href: '/courses?level=bootcamp',
          description: 'Short-term intensive programs',
        },
      ],
    },
    {
      title: 'Placements',
      href: '/placements',
      description: 'Success stories and job placements',
    },
    {
      title: 'About',
      href: '/about',
      description: 'Learn about our company and mission',
    },
    {
      title: 'Contact',
      href: '/contact',
      description: 'Get in touch with our team',
    },
    {
      title: 'Support',
      href: '/support',
      description: 'FAQs and customer support',
    },
    {
      title: 'Blog',
      href: '/blog',
      description: 'Latest news and insights',
    },
  ]
  
  // Countries for study abroad
  export const STUDY_COUNTRIES = [
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'NL', name: 'Netherlands', flag: '🇳🇱' },
    { code: 'SE', name: 'Sweden', flag: '🇸🇪' },
    { code: 'NO', name: 'Norway', flag: '🇳🇴' },
    { code: 'DK', name: 'Denmark', flag: '🇩🇰' },
    { code: 'FI', name: 'Finland', flag: '🇫🇮' },
    { code: 'CH', name: 'Switzerland', flag: '🇨🇭' },
    { code: 'NZ', name: 'New Zealand', flag: '🇳🇿' },
    { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
  ]
  
  // Study levels
  export const STUDY_LEVELS = [
    { value: 'undergraduate', label: 'Undergraduate' },
    { value: 'masters', label: 'Masters' },
    { value: 'phd', label: 'PhD' },
    { value: 'bootcamp', label: 'Bootcamp' },
    { value: 'certificate', label: 'Certificate' },
  ]
  
  // Fields of study
  export const STUDY_FIELDS = [
    'Computer Science',
    'Data Science',
    'Artificial Intelligence',
    'Cybersecurity',
    'Software Engineering',
    'Business Administration',
    'Finance',
    'Marketing',
    'International Relations',
    'Medicine',
    'Engineering',
    'Architecture',
    'Design',
    'Psychology',
    'Education',
    'Law',
    'Environmental Science',
    'Public Health',
    'Communications',
    'Liberal Arts',
  ]
  
  // Blog categories
  export const BLOG_CATEGORIES = [
    { slug: 'study-abroad', name: 'Study Abroad' },
    { slug: 'scholarships', name: 'Scholarships' },
    { slug: 'visa-guide', name: 'Visa Guide' },
    { slug: 'career-advice', name: 'Career Advice' },
    { slug: 'student-life', name: 'Student Life' },
    { slug: 'university-reviews', name: 'University Reviews' },
    { slug: 'success-stories', name: 'Success Stories' },
  ]
  
  // Service categories
  export const SERVICE_CATEGORIES = [
    {
      id: 'study-abroad',
      title: 'Study Abroad',
      description: 'Complete guidance for studying overseas',
      icon: 'GraduationCap',
      services: [
        'University Selection',
        'Application Assistance',
        'Document Preparation',
        'Interview Coaching',
      ],
    },
    {
      id: 'visa-assistance',
      title: 'Visa Assistance',
      description: 'Expert help with visa applications',
      icon: 'FileText',
      services: [
        'Visa Documentation',
        'Application Support',
        'Interview Preparation',
        'Status Tracking',
      ],
    },
    {
      id: 'career-guidance',
      title: 'Career Guidance',
      description: 'Professional career development support',
      icon: 'Briefcase',
      services: [
        'Career Counseling',
        'Resume Building',
        'Job Placement',
        'Interview Training',
      ],
    },
    {
      id: 'application-support',
      title: 'Application Support',
      description: 'End-to-end application assistance',
      icon: 'Send',
      services: [
        'Application Review',
        'Essay Writing',
        'Recommendation Letters',
        'Deadline Management',
      ],
    },
  ]
  
  // Company information
  export const COMPANY_INFO = {
    name: 'Foresight Axis',
    tagline: 'Your Gateway to Global Education',
    description: 'Leading study abroad consultancy helping students achieve their international education dreams',
    email: 'info@foresightaxis.com.ng',
    phone: '+234 (0) 123 456 789',
    address: {
      street: '123 Education Boulevard',
      city: 'Lagos',
      state: 'Lagos State',
      country: 'Nigeria',
      postal: '100001',
    },
    social: {
      facebook: 'https://facebook.com/foresightaxis',
      twitter: 'https://twitter.com/foresightaxis',
      linkedin: 'https://linkedin.com/company/foresightaxis',
      instagram: 'https://instagram.com/foresightaxis',
      youtube: 'https://youtube.com/foresightaxis',
    },
    workingHours: {
      weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM',
      saturday: 'Saturday: 10:00 AM - 4:00 PM',
      sunday: 'Sunday: Closed',
    },
  }
  
  // Animation configurations
  export const ANIMATIONS = {
    pageTransition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
    fadeIn: {
      duration: 0.6,
      delay: 0.2,
    },
    slideUp: {
      duration: 0.8,
      delay: 0.1,
    },
    stagger: {
      duration: 0.1,
    },
  }
  
  // API endpoints (would be environment variables in production)
  export const API_ENDPOINTS = {
    courses: '/api/courses',
    universities: '/api/universities',
    blog: '/api/blog',
    contact: '/api/contact',
    newsletter: '/api/newsletter',
    search: '/api/search',
  }