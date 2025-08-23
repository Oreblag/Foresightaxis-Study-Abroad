import { configureStore } from '@reduxjs/toolkit'
import { coursesSlice } from './slices/coursesSlice'
import { blogSlice } from './slices/blogSlice'
import { uiSlice } from './slices/uiSlice'
import { userSlice } from './slices/userSlice'

export const store = configureStore({
  reducer: {
    courses: coursesSlice.reducer,
    blog: blogSlice.reducer,
    ui: uiSlice.reducer,
    user: userSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch