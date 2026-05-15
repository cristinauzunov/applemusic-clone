import { createSlice } from '@reduxjs/toolkit'

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    ids: [],
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const trackId = action.payload
      const alreadySaved = state.ids.includes(trackId)

      if (alreadySaved) {
        state.ids = state.ids.filter((id) => id !== trackId)
      } else {
        state.ids.push(trackId)
      }
    },
  },
})

export const { toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer