import { defineStore } from 'pinia'
import { axiosInstance } from '@/plugins/axios'
import { handleError } from '@/helpers/errorHelper'
import Cookies from 'js-cookie'

export const useAuthStore = defineStore("auth", {
    state: () => ({
        token: Cookies.get('token') || null,
        user: null,
        loading: false,
        error: null,
        success: null,
        isCheckingAuth: false, // Flag to prevent multiple simultaneous auth checks
    }),

    getters: {
        isAuthenticated: (state) => !!state.user,
    },

    actions: {
        async login(credentials) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.post('/auth/login', credentials)
                const { token, user } = response.data.data

                Cookies.set('token', token, { expires: 7 })
                this.token = token
                this.user = user
                this.success = 'Login berhasil!'

                // Return the user role so router can handle navigation
                return user.role
            } catch (error) {
                this.error = handleError(error)
                throw error
            } finally {
                this.loading = false
            }
        },

        async register(credentials) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.post('/auth/register', credentials)
                const { token, user } = response.data.data

                Cookies.set('token', token, { expires: 7 })
                this.token = token
                this.user = user
                this.success = 'Registrasi berhasil!'

                // Return success so router can handle navigation
                return true
            } catch (error) {
                this.error = handleError(error)
                throw error
            } finally {
                this.loading = false
            }
        },

        async logout() {
            this.loading = true
            try {
                await axiosInstance.post('/auth/logout')
            } catch (error) {
                // silently ignore logout errors
            } finally {
                Cookies.remove('token')
                this.token = null
                this.user = null
                this.loading = false
                // Return success so component can handle navigation
                return true
            }
        },

        async checkAuth() {
            // Prevent multiple simultaneous auth checks
            if (this.isCheckingAuth) {
                return
            }

            this.isCheckingAuth = true
            this.loading = true
            try {
                const response = await axiosInstance.get('/auth/me')
                this.user = response.data.data
            } catch (error) {
                Cookies.remove('token')
                this.token = null
                this.user = null
                throw error
            } finally {
                this.loading = false
                this.isCheckingAuth = false
            }
        }
    },
})