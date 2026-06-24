import { defineStore } from 'pinia'
import { axiosInstance } from '@/plugins/axios'
import { handleError } from '@/helpers/errorHelper'

export const useCategoryStore = defineStore("category", {
    state: () => ({
        categories: [],
        loading: false,
        error: null,
        success: null,
    }),

    actions: {
        async fetchCategories() {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.get('/categories')
                this.categories = response.data.data
            } catch (error) {
                this.error = handleError(error)
            } finally {
                this.loading = false
            }
        },

        async createCategory(payload) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.post('/categories', payload)
                this.success = 'Kategori berhasil dibuat!'
                this.categories.push(response.data.data)
                return response.data.data
            } catch (error) {
                this.error = handleError(error)
                return null
            } finally {
                this.loading = false
            }
        },

        async updateCategory(id, payload) {
            this.loading = true
            this.error = null
            try {
                const response = await axiosInstance.put(`/categories/${id}`, payload)
                this.success = 'Kategori berhasil diupdate!'
                const index = this.categories.findIndex(c => c.id === id)
                if (index !== -1) {
                    this.categories[index] = response.data.data
                }
                return response.data.data
            } catch (error) {
                this.error = handleError(error)
                return null
            } finally {
                this.loading = false
            }
        },

        async deleteCategory(id) {
            this.loading = true
            this.error = null
            try {
                await axiosInstance.delete(`/categories/${id}`)
                this.success = 'Kategori berhasil dihapus!'
                this.categories = this.categories.filter(c => c.id !== id)
            } catch (error) {
                this.error = handleError(error)
            } finally {
                this.loading = false
            }
        },
    }
})
