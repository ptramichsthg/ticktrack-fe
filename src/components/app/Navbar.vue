<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import FeatherIcon from '@/components/FeatherIcon.vue'
import { DateTime } from 'luxon'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()
const router = useRouter()
const { user } = storeToRefs(authStore)
const { notifications, unreadCount } = storeToRefs(notificationStore)
const { logout } = authStore

const showUserMenu = ref(false)
const showNotifications = ref(false)

// Fetch notifications on mount
onMounted(async () => {
    await notificationStore.fetchNotifications()
    await notificationStore.fetchUnreadCount()
    
    // Refresh unread count every 30 seconds
    setInterval(async () => {
        await notificationStore.fetchUnreadCount()
    }, 30000)
})

const toggleUserMenu = () => {
    showUserMenu.value = !showUserMenu.value
    showNotifications.value = false
}

const toggleNotifications = async () => {
    showNotifications.value = !showNotifications.value
    showUserMenu.value = false
    
    // Refresh notifications when opening dropdown
    if (showNotifications.value) {
        await notificationStore.fetchNotifications()
    }
}

const handleLogout = async () => {
    await logout()
    router.push({ name: 'login' })
}

const goToProfile = () => {
    showUserMenu.value = false
    router.push({ name: 'app.profile' })
}

const goToNotifications = () => {
    showNotifications.value = false
    router.push({ name: 'app.notifications' })
}

const markAsRead = async (id) => {
    await notificationStore.markAsRead(id)
}

const getNotificationIcon = (type) => {
    const icons = {
        ticket_reply: 'message-square',
        ticket_status: 'refresh-cw',
        ticket_resolved: 'check-circle',
    }
    return icons[type] || 'bell'
}

const getRelativeTime = (dateString) => {
    return DateTime.fromISO(dateString).setLocale('id').toRelative()
}
</script>

<template>
    <nav class="bg-white border-b border-gray-200 sticky top-0 z-40 backdrop-blur-sm bg-white/95">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                <div class="flex items-center">
                    <RouterLink :to="{ name: 'app.dashboard' }" class="flex items-center group">
                        <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
                            <FeatherIcon name="activity" :size="24" class="text-white" />
                        </div>
                        <span class="ml-3 text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">TickTrack</span>
                    </RouterLink>
                </div>
                <div class="flex items-center space-x-3">
                    <!-- Notifications -->
                    <div class="relative">
                        <button @click="toggleNotifications" class="relative p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
                            <FeatherIcon name="bell" :size="20" />
                            <span v-if="unreadCount > 0" class="absolute top-1.5 right-1.5 w-5 h-5 bg-red-500 rounded-full ring-2 ring-white flex items-center justify-center text-xs text-white font-bold">
                                {{ unreadCount }}
                            </span>
                        </button>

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
                                            <FeatherIcon :name="getNotificationIcon(notification.type)" :size="20" class="text-blue-600" />
                                        </div>
                                        <div class="flex-1 min-w-0">
                                            <p class="text-sm font-medium text-gray-900 mb-1">{{ notification.title }}</p>
                                            <p class="text-xs text-gray-600 line-clamp-2">{{ notification.message }}</p>
                                            <p class="text-xs text-gray-500 mt-1">{{ getRelativeTime(notification.created_at) }}</p>
                                        </div>
                                        <div v-if="!notification.read" class="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 ml-2 mt-2"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- User Menu -->
                    <div class="relative">
                        <button @click="toggleUserMenu"
                            class="flex items-center space-x-3 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-xl transition-all">
                            <img :src="`https://ui-avatars.com/api/?name=${user?.name}&background=0D8ABC&color=fff&bold=true`"
                                alt="Profile" class="w-8 h-8 rounded-lg ring-2 ring-white shadow-sm">
                            <div class="hidden md:block text-left">
                                <p class="text-sm font-semibold text-gray-900">{{ user?.name }}</p>
                                <p class="text-xs text-gray-500">User</p>
                            </div>
                            <FeatherIcon name="chevron-down" :size="16" class="text-gray-500" />
                        </button>

                        <div v-show="showUserMenu"
                            class="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-fade-in">
                            <div class="px-4 py-3 border-b border-gray-100">
                                <p class="text-sm font-semibold text-gray-900">{{ user?.name }}</p>
                                <p class="text-xs text-gray-500 mt-0.5">{{ user?.email }}</p>
                            </div>
                            <RouterLink :to="{ name: 'app.dashboard' }" @click="showUserMenu = false"
                                class="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                <FeatherIcon name="home" :size="16" class="mr-3 text-gray-500" />
                                Dashboard
                            </RouterLink>
                            <RouterLink :to="{ name: 'app.history' }" @click="showUserMenu = false"
                                class="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                <FeatherIcon name="clock" :size="16" class="mr-3 text-gray-500" />
                                Riwayat Tiket
                            </RouterLink>
                            <RouterLink :to="{ name: 'app.faq' }" @click="showUserMenu = false"
                                class="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                <FeatherIcon name="help-circle" :size="16" class="mr-3 text-gray-500" />
                                FAQ
                            </RouterLink>
                            <div class="border-t border-gray-100 my-2"></div>
                            <button @click="goToProfile"
                                class="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                <FeatherIcon name="user" :size="16" class="mr-3 text-gray-500" />
                                Profil Saya
                            </button>
                            <RouterLink :to="{ name: 'app.notifications' }" @click="showUserMenu = false"
                                class="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                <FeatherIcon name="bell" :size="16" class="mr-3 text-gray-500" />
                                Notifikasi
                                <span v-if="unreadCount > 0" class="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                    {{ unreadCount }}
                                </span>
                            </RouterLink>
                            <RouterLink :to="{ name: 'app.settings' }" @click="showUserMenu = false"
                                class="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                <FeatherIcon name="settings" :size="16" class="mr-3 text-gray-500" />
                                Pengaturan
                            </RouterLink>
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
    </nav>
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