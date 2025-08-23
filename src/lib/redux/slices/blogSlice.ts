import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { BlogPost, BlogCategory } from '@/types'

interface BlogState {
  posts: BlogPost[]
  categories: BlogCategory[]
  featuredPosts: BlogPost[]
  currentPost: BlogPost | null
  isLoading: boolean
  error: string | null
  pagination: {
    page: number
    totalPages: number
    total: number
  }
}

const initialState: BlogState = {
  posts: [],
  categories: [],
  featuredPosts: [],
  currentPost: null,
  isLoading: false,
  error: null,
  pagination: {
    page: 1,
    totalPages: 1,
    total: 0,
  },
}

// Mock blog data
const mockBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Complete Guide to Studying Abroad in 2024',
    slug: 'complete-guide-studying-abroad-2024',
    excerpt: 'Everything you need to know about studying abroad, from choosing the right country to visa applications.',
    content: `
      # Complete Guide to Studying Abroad in 2024

      Studying abroad is one of the most rewarding experiences you can have. Here's everything you need to know...

      ## Choosing the Right Country
      Consider factors like language, culture, cost of living, and career opportunities...

      ## Application Process
      Start your application process at least 12 months before your intended start date...
    `,
    author: {
      id: 'author-1',
      name: 'Sarah Johnson',
      bio: 'Education Consultant with 10+ years experience',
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
    excerpt: 'Discover the best scholarship opportunities available for international students this year.',
    content: `
      # Top Scholarships for International Students 2024

      Finding funding for your international education is crucial. Here are the top scholarships...
    `,
    author: {
      id: 'author-2',
      name: 'Michael Chen',
      bio: 'Scholarship Advisor and Financial Aid Expert',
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
]

// Async thunks
export const fetchBlogPosts = createAsyncThunk(
  'blog/fetchPosts',
  async ({ page = 1, category }: { page?: number; category?: string } = {}) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    let filteredPosts = mockBlogPosts
    if (category) {
      filteredPosts = mockBlogPosts.filter(post => post.category.slug === category)
    }

    return {
      posts: filteredPosts,
      pagination: {
        page,
        totalPages: Math.ceil(filteredPosts.length / 10),
        total: filteredPosts.length,
      },
    }
  }
)

export const fetchBlogPost = createAsyncThunk(
  'blog/fetchPost',
  async (slug: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockBlogPosts.find(post => post.slug === slug) || null
  }
)

export const fetchFeaturedPosts = createAsyncThunk(
  'blog/fetchFeaturedPosts',
  async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockBlogPosts.slice(0, 3)
  }
)

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    clearCurrentPost: (state) => {
      state.currentPost = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch blog posts
      .addCase(fetchBlogPosts.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchBlogPosts.fulfilled, (state, action) => {
        state.isLoading = false
        state.posts = action.payload.posts
        state.pagination = action.payload.pagination
      })
      .addCase(fetchBlogPosts.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message || 'Failed to fetch blog posts'
      })
      // Fetch single blog post
      .addCase(fetchBlogPost.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchBlogPost.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentPost = action.payload
      })
      .addCase(fetchBlogPost.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message || 'Failed to fetch blog post'
      })
      // Fetch featured posts
      .addCase(fetchFeaturedPosts.fulfilled, (state, action) => {
        state.featuredPosts = action.payload
      })
  },
})

export const { clearCurrentPost, clearError } = blogSlice.actions
export { blogSlice }