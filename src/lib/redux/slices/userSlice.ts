import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { ContactForm } from '@/types'

interface User {
  id: string
  name: string
  email: string
  phone?: string
  preferences: {
    newsletter: boolean
    notifications: boolean
    preferredCountries: string[]
    fieldsOfInterest: string[]
  }
}

interface UserState {
  currentUser: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  contactSubmissions: ContactForm[]
}

const initialState: UserState = {
  currentUser: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  contactSubmissions: [],
}

// Async thunks
export const submitContactForm = createAsyncThunk(
  'user/submitContactForm',
  async (formData: ContactForm) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // In a real app, this would make an API call
    return {
      ...formData,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
    }
  }
)

export const subscribeNewsletter = createAsyncThunk(
  'user/subscribeNewsletter',
  async (email: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    return { email, subscribedAt: new Date().toISOString() }
  }
)

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload
      state.isAuthenticated = !!action.payload
    },
    updateUserPreferences: (state, action: PayloadAction<Partial<User['preferences']>>) => {
      if (state.currentUser) {
        state.currentUser.preferences = {
          ...state.currentUser.preferences,
          ...action.payload,
        }
      }
    },
    clearError: (state) => {
      state.error = null
    },
    logout: (state) => {
      state.currentUser = null
      state.isAuthenticated = false
    },
  },
  extraReducers: (builder) => {
    builder
      // Submit contact form
      .addCase(submitContactForm.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(submitContactForm.fulfilled, (state, action) => {
        state.isLoading = false
        state.contactSubmissions.push(action.payload)
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message || 'Failed to submit contact form'
      })
      // Subscribe newsletter
      .addCase(subscribeNewsletter.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(subscribeNewsletter.fulfilled, (state) => {
        state.isLoading = false
      })
      .addCase(subscribeNewsletter.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message || 'Failed to subscribe to newsletter'
      })
  },
})

export const { setUser, updateUserPreferences, clearError, logout } = userSlice.actions
export { userSlice }