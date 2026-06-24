import { defineStore } from 'pinia'
import { axiosInstance } from '@/plugins/axios'
import { handleError } from '@/helpers/errorHelper'

export const useNotificationStore = defineStore("notification", {
    state: () => ({
        notifications: [],
        unreadCount: 0,
        loading: false,
        error: null,
        success: null,
    }),

    actions: {
        async fetchNotifications(unreadOnly = false) {
            this.loading = true
            this.error = null
            try {
                const params = unreadOnly ? { unread: 'true' } : {}
                const response = await axiosInstance.get('/notifications', { params })
                this.notifications = response.data.data
            } catch (error) {
                this.error = handleError(error)
            } finally {
                this.loading = false
            }
        },

        async fetchUnreadCount() {
            try {
                const response = await axiosInstance.get('/notifications/unread-count')
                this.unreadCount = response.data.data.count
            } catch (error) {
                this.error = handleError(error)
            }
        },

        async markAsRead(id) {
            try {
                await axiosInstance.post(`/notifications/${id}/read`)
                // Update local state
                const notification = this.notifications.find(n => n.id === id)
                if (notification) {
                    notification.read = true
                }
                // Update unread count
                await this.fetchUnreadCount()
                this.success = 'Notifikasi ditandai sebagai dibaca'
            } catch (error) {
                this.error = handleError(error)
            }
        },

        async markAllAsRead() {
            try {
                await axiosInstance.post('/notifications/mark-all-read')
                // Update local state
                this.notifications.forEach(n => n.read = true)
                this.unreadCount = 0
                this.success = 'Semua notifikasi ditandai sebagai dibaca'
            } catch (error) {
                this.error = handleError(error)
            }
        },

        async deleteNotification(id) {
            try {
                await axiosInstance.delete(`/notifications/${id}`)
                // Remove from local state
                this.notifications = this.notifications.filter(n => n.id !== id)
                // Update unread count
                await this.fetchUnreadCount()
                this.success = 'Notifikasi berhasil dihapus'
            } catch (error) {
                this.error = handleError(error)
            }
        },
    }
})
