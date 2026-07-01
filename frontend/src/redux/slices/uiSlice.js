import { createSlice } from '@reduxjs/toolkit'

const darkMode = localStorage.getItem('darkMode') === 'true'
if (darkMode) document.documentElement.classList.add('dark')

const uiSlice = createSlice({
  name: 'ui',
  initialState: { darkMode, sidebarOpen: false },
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
      localStorage.setItem('darkMode', state.darkMode)
      document.documentElement.classList.toggle('dark', state.darkMode)
    },
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen },
    closeSidebar: (state) => { state.sidebarOpen = false }
  }
})

export const { toggleDarkMode, toggleSidebar, closeSidebar } = uiSlice.actions
export default uiSlice.reducer
