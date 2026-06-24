import axios from 'axios'
import Cookies from 'js-cookie'

const axiosInstance = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    timeout: 10000, // Reduced from 30000 to 10000 (10 seconds)
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    },
})

// Inject Bearer token from cookie on every request
axiosInstance.interceptors.request.use(
    (config) => {
        const token = Cookies.get('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// Global response error handler
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.code === 'ECONNABORTED') {
            alert('Request timeout. Pastikan backend server berjalan di http://127.0.0.1:8000')
        }
        
        if (!error.response) {
            alert('Tidak bisa terhubung ke server. Pastikan backend berjalan di http://127.0.0.1:8000')
        }
        
        if (error.response?.status === 401 && !error.config.url.includes('/auth/login')) {
            Cookies.remove('token')
            if (window.location.pathname !== '/auth/login') {
                window.location.href = '/auth/login'
            }
        }
        return Promise.reject(error)
    }
)

export { axiosInstance }
export default axiosInstance
