import { defineStore } from 'pinia'
import axios from '@/plugins/axios'

export const useUserStore = defineStore('user', {
  state: () => ({
    users: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchUsers(filters = {}) {
      this.loading = true
      this.error = null
      try {
        const params = {}
        if (filters.search) params.search = filters.search
        if (filters.role && filters.role !== 'all') params.role = filters.role
        if (filters.status && filters.status !== 'all') params.status = filters.status

        const response = await axios.get('/users', { params })
        this.users = response.data.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Gagal memuat data pengguna'
        throw error
      } finally {
        this.loading = false
      }
    },

    async createUser(userData) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post('/users', userData)
        this.users.unshift(response.data.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Gagal membuat pengguna'
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateUser(id, userData) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.put(`/users/${id}`, userData)
        const index = this.users.findIndex(u => u.id === id)
        if (index !== -1) {
          this.users[index] = response.data.data
        }
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Gagal memperbarui pengguna'
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteUser(id) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.delete(`/users/${id}`)
        this.users = this.users.filter(u => u.id !== id)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Gagal menghapus pengguna'
        throw error
      } finally {
        this.loading = false
      }
    },

    async toggleUserStatus(id) {
      // Don't set loading to true to avoid UI flicker
      this.error = null
      try {
        const response = await axios.post(`/users/${id}/toggle-status`)
        const index = this.users.findIndex(u => u.id === id)
        if (index !== -1) {
          this.users[index] = response.data.data
        }
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Gagal mengubah status pengguna'
        throw error
      }
    }
  }
})
