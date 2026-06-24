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
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const handleSubmit = async () => {
    try {
        await authStore.register(form.value)
        
        // Navigate to dashboard using router
        router.push({ name: 'app.dashboard' })
    } catch (error) {
        // Error is already handled in store
        console.error('Registration failed:', error)
    }
}

const togglePassword = () => {
    showPassword.value = !showPassword.value
}

const toggleConfirmPassword = () => {
    showConfirmPassword.value = !showConfirmPassword.value
}
</script>

<template>
    <div class="space-y-8">
        <!-- Header -->
        <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <FeatherIcon name="user-plus" :size="32" class="text-white" />
            </div>
            <h2 class="text-3xl font-bold text-gray-900 mb-2">Buat Akun Baru</h2>
            <p class="text-gray-500">Daftar untuk mulai menggunakan TickTrack</p>
        </div>

        <form class="space-y-5" @submit.prevent="handleSubmit">
            <!-- Error Alert -->
            <div v-if="error" class="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg text-sm flex items-start gap-3 animate-shake">
                <FeatherIcon name="alert-circle" :size="20" class="shrink-0 mt-0.5" />
                <div>
                    <p class="font-semibold">Pendaftaran Gagal</p>
                    <p class="text-xs mt-1">{{ typeof error === 'string' ? error : 'Terjadi kesalahan. Periksa kembali data Anda.' }}</p>
                </div>
            </div>

            <!-- Name -->
            <div>
                <label for="name" class="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                <div class="relative group">
                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                        <FeatherIcon name="user" :size="20" />
                    </div>
                    <input type="text" id="name" name="name" required v-model="form.name"
                        @keyup.enter="handleSubmit"
                        class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                        placeholder="John Doe">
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
                        placeholder="Minimal 8 karakter">
                    <div class="absolute inset-y-0 right-0 pr-4 flex items-center">
                        <button type="button" @click="togglePassword" class="text-gray-400 hover:text-gray-600 focus:outline-none transition-colors">
                            <FeatherIcon :name="showPassword ? 'eye-off' : 'eye'" :size="20" />
                        </button>
                    </div>
                </div>
            </div>

            <!-- Confirm Password -->
            <div>
                <label for="password_confirmation" class="block text-sm font-semibold text-gray-700 mb-2">Konfirmasi Password</label>
                <div class="relative group">
                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                        <FeatherIcon name="shield" :size="20" />
                    </div>
                    <input :type="showConfirmPassword ? 'text' : 'password'" id="password_confirmation" name="password_confirmation" required v-model="form.password_confirmation"
                        @keyup.enter="handleSubmit"
                        class="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                        placeholder="Ulangi password Anda">
                    <div class="absolute inset-y-0 right-0 pr-4 flex items-center">
                        <button type="button" @click="toggleConfirmPassword" class="text-gray-400 hover:text-gray-600 focus:outline-none transition-colors">
                            <FeatherIcon :name="showConfirmPassword ? 'eye-off' : 'eye'" :size="20" />
                        </button>
                    </div>
                </div>
            </div>

            <!-- Terms & Conditions -->
            <div class="flex items-start">
                <input type="checkbox" id="terms" name="terms" required
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer mt-1">
                <label for="terms" class="ml-2 block text-sm text-gray-600 cursor-pointer">
                    Saya setuju dengan <a href="#" class="text-blue-600 hover:text-blue-700 font-medium">Syarat & Ketentuan</a> dan <a href="#" class="text-blue-600 hover:text-blue-700 font-medium">Kebijakan Privasi</a>
                </label>
            </div>

            <!-- Submit Button -->
            <div>
                <button type="submit" :disabled="loading"
                    class="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-60 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                    <svg v-if="loading" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    <FeatherIcon v-else name="user-plus" :size="20" />
                    {{ loading ? 'Memproses...' : 'Buat Akun' }}
                </button>
            </div>
        </form>


        <!-- Login Link -->
        <div class="text-center">
            <p class="text-sm text-gray-600">
                Sudah punya akun?
                <RouterLink :to="{ name: 'login' }" class="font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                    Masuk sekarang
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