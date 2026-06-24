<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import FeatherIcon from '@/components/FeatherIcon.vue'

const authStore = useAuthStore()
const router = useRouter()
const { loading, error } = storeToRefs(authStore)

const form = ref({
    email: '',
    password: '',
})

const showPassword = ref(false)

const handleSubmit = async () => {
    try {
        const role = await authStore.login(form.value)
        
        // Navigate based on role using router
        if (role === 'admin') {
            router.push({ name: 'admin.dashboard' })
        } else {
            router.push({ name: 'app.dashboard' })
        }
    } catch (error) {
        // Error is already handled in store
        console.error('Login failed:', error)
    }
}

const togglePassword = () => {
    showPassword.value = !showPassword.value
}
</script>

<template>
    <div class="space-y-8">
        <!-- Header -->
        <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <FeatherIcon name="activity" :size="32" class="text-white" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900 mb-2">Selamat Datang Kembali</h2>
            <p class="text-gray-500">Masuk ke akun Anda untuk melanjutkan</p>
        </div>

        <form class="space-y-6" @submit.prevent="handleSubmit">
            <!-- Error Alert -->
            <div v-if="error" class="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg text-sm flex items-start gap-3 animate-shake">
                <FeatherIcon name="alert-circle" :size="20" class="shrink-0 mt-0.5" />
                <div>
                    <p class="font-semibold">Login Gagal</p>
                    <p class="text-xs mt-1">{{ typeof error === 'string' ? error : 'Email atau password salah.' }}</p>
                </div>
            </div>

            <!-- Email -->
            <div>
                <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <div class="relative group">
                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                        <FeatherIcon name="mail" :size="20" />
                    </div>
                    <input type="email" id="email" name="email" required v-model="form.email"
                        @keyup.enter="handleSubmit"
                        class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                        placeholder="nama@perusahaan.com">
                </div>
            </div>

            <!-- Password -->
            <div>
                <label for="password" class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <div class="relative group">
                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                        <FeatherIcon name="lock" :size="20" />
                    </div>
                    <input :type="showPassword ? 'text' : 'password'" id="password" name="password" required v-model="form.password"
                        @keyup.enter="handleSubmit"
                        class="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                        placeholder="••••••••">
                    <div class="absolute inset-y-0 right-0 pr-4 flex items-center">
                        <button type="button" @click="togglePassword" class="text-gray-400 hover:text-gray-600 focus:outline-none transition-colors">
                            <FeatherIcon :name="showPassword ? 'eye-off' : 'eye'" :size="20" />
                        </button>
                    </div>
                </div>
            </div>

            <!-- Remember Me & Forgot Password -->
            <div class="flex items-center justify-between">
                <div class="flex items-center">
                    <input type="checkbox" id="remember" name="remember"
                        class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer">
                    <label for="remember" class="ml-2 block text-sm text-gray-700 cursor-pointer">Ingat saya</label>
                </div>
                <a href="#" class="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">Lupa password?</a>
            </div>

            <!-- Submit Button -->
            <div>
                <button type="submit" :disabled="loading"
                    class="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-60 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                    <svg v-if="loading" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    <FeatherIcon v-else name="log-in" :size="20" />
                    {{ loading ? 'Memproses...' : 'Masuk ke Akun' }}
                </button>
            </div>
        </form>


        <!-- Register Link -->
        <div class="text-center">
            <p class="text-sm text-gray-600">
                Belum punya akun?
                <RouterLink :to="{ name: 'register' }" class="font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                    Daftar sekarang
                </RouterLink>
            </p>
        </div>
    </div>
</template>

<style scoped>
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.animate-shake {
    animation: shake 0.5s ease-in-out;
}
</style>
