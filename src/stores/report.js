import { defineStore } from 'pinia'
import axios from '@/plugins/axios'

export const useReportStore = defineStore('report', {
  state: () => ({
    statistics: {
      total_tickets: 0,
      resolved_tickets: 0,
      avg_resolution_time: 0,
      satisfaction_rate: 0
    },
    trend: {
      labels: [],
      created: [],
      resolved: []
    },
    categories: {
      labels: [],
      data: [],
      colors: []
    },
    loading: false,
    error: null
  }),

  actions: {
    async fetchReports(filters = {}) {
      this.loading = true
      this.error = null
      try {
        const params = {}
        if (filters.type) params.type = filters.type
        if (filters.month) params.month = filters.month
        if (filters.year) params.year = filters.year
        if (filters.day) params.day = filters.day

        const response = await axios.get('/reports', { params })
        
        this.statistics = response.data.data.statistics
        this.trend = response.data.data.trend
        this.categories = response.data.data.categories
        
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Gagal memuat data laporan'
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})
