import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { Course, SearchFilters, SearchResults } from '@/types'

interface CoursesState {
  courses: Course[]
  searchResults: SearchResults | null
  filters: SearchFilters
  isLoading: boolean
  error: string | null
  featuredCourses: Course[]
}

const initialState: CoursesState = {
  courses: [],
  searchResults: null,
  filters: {},
  isLoading: false,
  error: null,
  featuredCourses: [],
}

// Async thunks
export const searchCourses = createAsyncThunk(
  'courses/searchCourses',
  async (filters: SearchFilters) => {
    // API call would go here
    // For now, return mock data
    const mockResults: SearchResults = {
      courses: [
        {
          id: '1',
          title: 'MSc Data Science',
          description: 'Advanced data science program with industry partnerships',
          duration: '1 year',
          level: 'masters',
          field: 'Computer Science',
          university: {
            id: 'univ-1',
            name: 'University of Glasgow',
            country: 'United Kingdom',
            city: 'Glasgow',
            website: 'https://glasgow.ac.uk',
            description: 'Leading research university',
            accreditations: ['QAA'],
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
          country: 'United Kingdom',
          tuitionFee: 25000,
          currency: 'GBP',
          scholarshipAvailable: true,
          entryRequirements: ['Bachelor degree', 'IELTS 6.5'],
          image: '/images/courses/data-science.jpg',
          tags: ['Data Science', 'Machine Learning', 'Analytics'],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
        {
          id: '2',
          title: 'BSc Computer Science',
          description: 'Comprehensive undergraduate computer science program',
          duration: '4 years',
          level: 'undergraduate',
          field: 'Computer Science',
          university: {
            id: 'univ-2',
            name: 'State University',
            country: 'United States',
            city: 'California',
            website: 'https://stateuniv.edu',
            description: 'Public research university',
            accreditations: ['ABET'],
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
          country: 'United States',
          tuitionFee: 45000,
          currency: 'USD',
          scholarshipAvailable: false,
          entryRequirements: ['High School Diploma', 'SAT 1200+'],
          image: '/images/courses/computer-science.jpg',
          tags: ['Programming', 'Software Engineering', 'Algorithms'],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ],
      total: 2,
      page: 1,
      limit: 10,
    }
    return mockResults
  }
)

export const fetchFeaturedCourses = createAsyncThunk(
  'courses/fetchFeaturedCourses',
  async () => {
    // Mock featured courses
    return [
      {
        id: '1',
        title: 'AI & Machine Learning Bootcamp',
        description: 'Intensive 12-week program covering modern AI techniques',
        duration: '12 weeks',
        level: 'bootcamp' as const,
        field: 'Artificial Intelligence',
        university: {
          id: 'univ-3',
          name: 'TechForge Academy',
          country: 'United Kingdom',
          city: 'London',
          website: 'https://techforge.edu',
          description: 'Leading tech bootcamp provider',
          accreditations: ['Industry Certified'],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
        country: 'United Kingdom',
        tuitionFee: 8000,
        currency: 'GBP',
        scholarshipAvailable: true,
        entryRequirements: ['Basic programming knowledge'],
        image: '/images/courses/ai-bootcamp.jpg',
        tags: ['AI', 'Machine Learning', 'Python'],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
    ]
  }
)

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<SearchFilters>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearFilters: (state) => {
      state.filters = {}
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchCourses.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(searchCourses.fulfilled, (state, action) => {
        state.isLoading = false
        state.searchResults = action.payload
      })
      .addCase(searchCourses.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message || 'Failed to search courses'
      })
      .addCase(fetchFeaturedCourses.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchFeaturedCourses.fulfilled, (state, action) => {
        state.isLoading = false
        state.featuredCourses = action.payload
      })
      .addCase(fetchFeaturedCourses.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message || 'Failed to fetch featured courses'
      })
  },
})

export const { setFilters, clearFilters, clearError } = coursesSlice.actions
export { coursesSlice }