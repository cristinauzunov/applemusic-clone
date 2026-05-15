import { createSlice } from '@reduxjs/toolkit'

const playerSlice = createSlice({
  name: 'player',
  initialState: {
    currentTrack: null,
    isPlaying: false,
  },
  reducers: {
    setTrack: (state, action) => {
      state.currentTrack = action.payload
      state.isPlaying = true
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying
    },
  },
})

export const { setTrack, togglePlay } = playerSlice.actions
export default playerSlice.reducer