import { defineStore } from 'pinia'
import { axiosInstance } from '@/plugins/axios'
import { handleError } from '@/helpers/errorHelper'
import router from '@/router'

export const useTicketStore = defineStore("ticket", {
    state: () => ({
        tickets: [],
        ticket: null,
        pagination: {
            currentPage: 1,
            lastPage: 1,
            perPage: 15,
            total: 0,
        },
        loading: false,
        error: null,
        success: null,
    }),

    actions: {
        async fetchTickets(params = {}) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.get('/tickets', { params })
                this.tickets = response.data.data
                // Handle pagination metadata
                if (response.data.meta) {
                    this.pagination = {
                        currentPage: response.data.meta.current_page,
                        lastPage: response.data.meta.last_page,
                        perPage: response.data.meta.per_page,
                        total: response.data.meta.total,
                    }
                }
            } catch (error) {
                this.error = handleError(error)
            } finally {
                this.loading = false
            }
        },

        async fetchTicket(code) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.get(`/tickets/${code}`)
                this.ticket = response.data.data
                return response.data.data
            } catch (error) {
                this.error = handleError(error)
                return null
            } finally {
                this.loading = false
            }
        },

        async createTicket(payload) {
            this.loading = true
            this.error = null
            try {
                await axiosInstance.post('/tickets', payload)
                this.success = 'Tiket berhasil dibuat!'
                router.push({ name: 'app.dashboard' })
            } catch (error) {
                this.error = handleError(error)
            } finally {
                this.loading = false
            }
        },

        async createTicketReply(code, payload) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.post(`/tickets/${code}/replies`, payload)
                this.success = 'Balasan berhasil dikirim!'
                return response.data.data
            } catch (error) {
                this.error = handleError(error)
                return null
            } finally {
                this.loading = false
            }
        },

        async updateStatus(code, status) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.put(`/tickets/${code}/status`, { status })
                this.success = 'Status berhasil diupdate!'
                return response.data.data
            } catch (error) {
                this.error = handleError(error)
                return null
            } finally {
                this.loading = false
            }
        },

        async updatePriority(code, priority) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.put(`/tickets/${code}/priority`, { priority })
                this.success = 'Prioritas berhasil diupdate!'
                return response.data.data
            } catch (error) {
                this.error = handleError(error)
                return null
            } finally {
                this.loading = false
            }
        },

        async assignTicket(code, adminId) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.post(`/tickets/${code}/assign`, { admin_id: adminId })
                this.success = 'Tiket berhasil di-assign!'
                return response.data.data
            } catch (error) {
                this.error = handleError(error)
                return null
            } finally {
                this.loading = false
            }
        },

        async deleteTicket(code) {
            this.loading = true
            this.error = null
            try {
                await axiosInstance.delete(`/tickets/${code}`)
                this.success = 'Tiket berhasil dihapus!'
                // Remove ticket from local state
                this.tickets = this.tickets.filter(t => t.code !== code)
                return true
            } catch (error) {
                this.error = handleError(error)
                return false
            } finally {
                this.loading = false
            }
        },
    }
})