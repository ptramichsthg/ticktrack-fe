<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRoute, useRouter } from 'vue-router'
import FeatherIcon from '@/components/FeatherIcon.vue'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const handleLogout = async () => {
    await authStore.logout()
    router.push({ name: 'login' })
}
</script>

<template>
    <aside class="w-64 bg-white shadow-lg flex flex-col h-full">
        <!-- Brand -->
        <div class="p-6 border-b border-gray-100">
            <h1 class="text-2xl font-bold text-blue-600 flex items-center">
                <FeatherIcon name="activity" :size="28" class="mr-2" />
                TickTrack
            </h1>
            <p class="text-xs text-gray-400 mt-1">Panel Administrasi</p>
        </div>

        <!-- Nav -->
        <nav class="mt-4 flex-1 px-3 overflow-y-auto">
            <p class="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu Utama</p>

            <RouterLink :to="{ name: 'admin.dashboard' }"
                class="flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1 transition-colors"
                :class="{ 'bg-blue-50 text-blue-700 font-medium': $route.name === 'admin.dashboard' }">
                <FeatherIcon name="home" :size="20" class="mr-3" />
                Dashboard
            </RouterLink>

            <RouterLink :to="{ name: 'admin.ticket' }"
                class="flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1 transition-colors"
                :class="{ 'bg-blue-50 text-blue-700 font-medium': $route.name === 'admin.ticket' || $route.name === 'admin.ticket.detail' }">
                <FeatherIcon name="tag" :size="20" class="mr-3" />
                Tiket
            </RouterLink>

            <RouterLink :to="{ name: 'admin.users' }"
                class="flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1 transition-colors"
                :class="{ 'bg-blue-50 text-blue-700 font-medium': $route.name === 'admin.users' }">
                <FeatherIcon name="users" :size="20" class="mr-3" />
                Pengguna
            </RouterLink>

            <RouterLink :to="{ name: 'admin.reports' }"
                class="flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1 transition-colors"
                :class="{ 'bg-blue-50 text-blue-700 font-medium': $route.name === 'admin.reports' }">
                <FeatherIcon name="bar-chart-2" :size="20" class="mr-3" />
                Laporan
            </RouterLink>

            <p class="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-6">Pengaturan</p>

            <RouterLink :to="{ name: 'admin.categories' }"
                class="flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1 transition-colors"
                :class="{ 'bg-blue-50 text-blue-700 font-medium': $route.name === 'admin.categories' }">
                <FeatherIcon name="folder" :size="20" class="mr-3" />
                Kategori
            </RouterLink>

            <RouterLink :to="{ name: 'admin.settings' }"
                class="flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1 transition-colors"
                :class="{ 'bg-blue-50 text-blue-700 font-medium': $route.name === 'admin.settings' }">
                <FeatherIcon name="settings" :size="20" class="mr-3" />
                Pengaturan
            </RouterLink>

            <p class="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-6">Akun</p>

            <RouterLink :to="{ name: 'admin.profile' }"
                class="flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1 transition-colors"
                :class="{ 'bg-blue-50 text-blue-700 font-medium': $route.name === 'admin.profile' }">
                <FeatherIcon name="user" :size="20" class="mr-3" />
                Profil Saya
            </RouterLink>

            <RouterLink :to="{ name: 'admin.notifications' }"
                class="flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 mb-1 transition-colors"
                :class="{ 'bg-blue-50 text-blue-700 font-medium': $route.name === 'admin.notifications' }">
                <FeatherIcon name="bell" :size="20" class="mr-3" />
                Notifikasi
            </RouterLink>
        </nav>

        <!-- Logout -->
        <div class="p-3 border-t border-gray-100">
            <button @click="handleLogout"
                class="w-full flex items-center px-3 py-2.5 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors">
                <FeatherIcon name="log-out" :size="20" class="mr-3" />
                Keluar
            </button>
        </div>
    </aside>
</template>