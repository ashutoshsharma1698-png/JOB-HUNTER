import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/jobs', { params })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchJob = createAsyncThunk('jobs/fetchJob', async (id, { rejectWithValue }) => {
  try {
    const res = await api.get(`/jobs/${id}`)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const jobSlice = createSlice({
  name: 'jobs',
  initialState: {
    jobs: [],
    currentJob: null,
    total: 0,
    pages: 1,
    page: 1,
    loading: false,
    error: null,
    filters: {}
  },
  reducers: {
    setFilters: (state, action) => { state.filters = action.payload },
    clearCurrentJob: (state) => { state.currentJob = null }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => { state.loading = true })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false
        state.jobs = action.payload.jobs
        state.total = action.payload.total
        state.pages = action.payload.pages
        state.page = action.payload.page
      })
      .addCase(fetchJobs.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(fetchJob.pending, (state) => { state.loading = true })
      .addCase(fetchJob.fulfilled, (state, action) => { state.loading = false; state.currentJob = action.payload.job })
      .addCase(fetchJob.rejected, (state, action) => { state.loading = false; state.error = action.payload })
  }
})

export const { setFilters, clearCurrentJob } = jobSlice.actions
export default jobSlice.reducer
