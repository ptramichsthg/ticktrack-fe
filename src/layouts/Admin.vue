<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import Sidebar from '@/components/admin/Sidebar.vue'
import FeatherIcon from '@/components/FeatherIcon.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const { user } = storeToRefs(authStore)
const { logout } = authStore

const showUserMenu = ref(false)
const showNotifications = ref(false)

const notifications = ref([
    {
        id: 1,
        type: 'ticket_new',
        title: 'Tiket baru dari user',
        message: 'User telah membuat tiket baru #TK-001',
        read: false,
        created_at: '2024-05-15T10:30:00',
    },
    {
        id: 2,
        type: 'ticket_reply',
        title: 'Balasan baru pada tiket',
        message: 'User telah membalas tiket #TK-002',
        read: false,
        created_at: '2024-05-15T09:15:00',
    },
])

const unreadCount = computed(() => {
    return notifications.value.filter(n => !n.read).length
})

const toggleUserMenu = () => {
    showUserMenu.value = !showUserMenu.value
    showNotifications.value = false
}

const toggleNotifications = () => {
    showNotifications.value = !showNotifications.value
    showUserMenu.value = false
}

const handleLogout = async () => {
    await logout()
}

const goToProfile = () => {
    showUserMenu.value = false
    router.push({ name: 'admin.profile' })
}

const goToNotifications = () => {
    showNotifications.value = false
    router.push({ name: 'admin.notifications' })
}

const markAsRead = (id) => {
    const notification = notifications.value.find(n => n.id === id)
    if (notification) {
        notification.read = true
    }
}
</script>

<template>
    <div class="flex h-screen bg-gray-50">
        <!-- Sidebar -->
        <Sidebar />

        <!-- Main Content -->
        <main class="flex-1 overflow-x-hidden overflow-y-auto flex flex-col">
            <!-- Topbar -->
            <div class="bg-white shadow-sm sticky top-0 z-10">
                <div class="flex items-center justify-between px-6 py-4">
                    <h2 class="text-xl font-semibold text-gray-800">{{ $route.meta.title }}</h2>
                    <div class="flex items-center space-x-3">

                        <!-- Notifications -->
                        <div class="relative">
                            <button @click="toggleNotifications" class="relative p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
                                <FeatherIcon name="bell" :size="20" />
                                <span v-if="unreadCount > 0" class="absolute top-1.5 right-1.5 w-5 h-5 bg-red-500 rounded-full ring-2 ring-white flex items-center justify-center text-xs text-white font-bold">
                                    {{ unreadCount }}
                                </span>
                            </button>

                            <!-- Notifications Dropdown -->
                            <div v-show="showNotifications"
                                class="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-fade-in max-h-96 overflow-y-auto">
                                <div class="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                                    <h3 class="text-sm font-semibold text-gray-900">Notifikasi</h3>
                                    <button @click="goToNotifications" class="text-xs text-blue-600 hover:text-blue-700 font-medium">
                                        Lihat Semua
                                    </button>
                                </div>

                                <div v-if="notifications.length === 0" class="px-4 py-8 text-center">
                                    <FeatherIcon name="bell-off" :size="32" class="text-gray-300 mx-auto mb-2" />
                                    <p class="text-sm text-gray-500">Tidak ada notifikasi</p>
                                </div>

                                <div v-else class="divide-y divide-gray-100">
                                    <div v-for="notification in notifications.slice(0, 5)" :key="notification.id"
                                        :class="[
                                            'px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer',
                                            !notification.read && 'bg-blue-50'
                                        ]"
                                        @click="markAsRead(notification.id)">
                                        <div class="flex items-start">
                                            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mr-3">
                                                <FeatherIcon name="message-square" :size="20" class="text-blue-600" />
                                            </div>
                                            <div class="flex-1 min-w-0">
                                                <p class="text-sm font-medium text-gray-900 mb-1">{{ notification.title }}</p>
                                                <p class="text-xs text-gray-600 line-clamp-2">{{ notification.message }}</p>
                                                <p class="text-xs text-gray-500 mt-1">2 jam yang lalu</p>
                                            </div>
                                            <div v-if="!notification.read" class="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 ml-2 mt-2"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- User Menu -->
                        <div class="relative">
                            <button @click="toggleUserMenu" class="flex items-center space-x-3 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-xl transition-all">
                                <img :src="`https://ui-avatars.com/api/?name=${user?.name ?? 'Admin'}&background=0D8ABC&color=fff&bold=true`"
                                    alt="Profile" class="w-8 h-8 rounded-lg ring-2 ring-white shadow-sm">
                                <div class="hidden md:block text-left">
                                    <p class="text-sm font-semibold text-gray-900">{{ user?.name ?? 'Admin' }}</p>
                                    <p class="text-xs text-gray-500">Administrator</p>
                                </div>
                                <FeatherIcon name="chevron-down" :size="16" class="text-gray-500" />
                            </button>

                            <!-- User Dropdown -->
                            <div v-show="showUserMenu"
                                class="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-fade-in">
                                <div class="px-4 py-3 border-b border-gray-100">
                                    <p class="text-sm font-semibold text-gray-900">{{ user?.name ?? 'Admin' }}</p>
                                    <p class="text-xs text-gray-500 mt-0.5">{{ user?.email }}</p>
                                </div>
                                <RouterLink :to="{ name: 'admin.dashboard' }" @click="showUserMenu = false"
                                    class="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                    <FeatherIcon name="home" :size="16" class="mr-3 text-gray-500" />
                                    Dashboard
                                </RouterLink>
                                <button @click="goToProfile"
                                    class="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                    <FeatherIcon name="user" :size="16" class="mr-3 text-gray-500" />
                                    Profil Saya
                                </button>
                                <button @click="goToNotifications"
                                    class="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                    <FeatherIcon name="bell" :size="16" class="mr-3 text-gray-500" />
                                    Notifikasi
                                    <span v-if="unreadCount > 0" class="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                        {{ unreadCount }}
                                    </span>
                                </button>
                                <div class="border-t border-gray-100 my-2"></div>
                                <button @click="handleLogout"
                                    class="flex items-center w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                                    <FeatherIcon name="log-out" :size="16" class="mr-3" />
                                    Keluar
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <!-- Content -->
            <div class="p-6 space-y-6 flex-1">
                <router-view></router-view>
            </div>
        </main>
    </div>
</template>

<style scoped>
@keyframes fade-in {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in {
    animation: fade-in 0.2s ease-out;
}
</style>