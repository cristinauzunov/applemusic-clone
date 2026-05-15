import { configureStore } from '@reduxjs/toolkit'
import playerReducer from './playerSlice'
import favoritesReducer from './favoritesSlice'

const store = configureStore({
  reducer: {
    player: playerReducer,
    favorites: favoritesReducer,
  },
})

export default store