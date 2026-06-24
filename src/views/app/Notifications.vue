<script setup>
import { ref, onMounted, computed } from 'vue'
import { useNotificationStore } from '@/stores/notification'
import { storeToRefs } from 'pinia'
import FeatherIcon from '@/components/FeatherIcon.vue'
import { DateTime } from 'luxon'

const notificationStore = useNotificationStore()
const { notifications, loading, unreadCount, success } = storeToRefs(notificationStore)

const filter = ref('all')

const filteredNotifications = computed(() => {
    if (filter.value === 'unread') {
        return notifications.value.filter(n => !n.read)
    }
    return notifications.value
})

const localUnreadCount = computed(() => {
    return notifications.value.filter(n => !n.read).length
})

onMounted(async () => {
    await notificationStore.fetchNotifications()
    await notificationStore.fetchUnreadCount()
})

const markAsRead = async (id) => {
    await notificationStore.markAsRead(id)
}

const markAllAsRead = async () => {
    await notificationStore.markAllAsRead()
}

const deleteNotification = async (id) => {
    await notificationStore.deleteNotification(id)
}

const getNotificationIcon = (type) => {
    const icons = {
        ticket_reply: 'message-square',
        ticket_status: 'refresh-cw',
        ticket_resolved: 'check-circle',
    }
    return icons[type] || 'bell'
}

const getNotificationColor = (type) => {
    const colors = {
        ticket_reply: 'blue',
        ticket_status: 'yellow',
        ticket_resolved: 'green',
    }
    return colors[type] || 'gray'
}
</script>

<template>
    <div class="space-y-6">
        <!-- Success Alert -->
        <div v-if="success"
            class="bg-green-50 border-l-4 border-green-500 text-green-700 px-4 py-3 rounded-lg flex items-center justify-between shadow-sm">
            <div class="flex items-center">
                <FeatherIcon name="check-circle" :size="20" class="mr-3 text-green-600" />
                <span class="font-medium">{{ success }}</span>
            </div>
            <button class="flex items-center justify-center hover:bg-green-100 rounded-lg p-1 transition-colors"
                @click="notificationStore.success = null">
                <FeatherIcon name="x" :size="20" class="text-green-600" />
            </button>
        </div>

        <div class="flex items-center justify-between">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">Notifikasi</h1>
                <p class="text-sm text-gray-500 mt-1">Kelola dan lihat semua notifikasi Anda</p>
            </div>
            <button @click="markAllAsRead" v-if="localUnreadCount > 0"
                class="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <FeatherIcon name="check-double" :size="16" class="mr-2" />
                Tandai Semua Dibaca
            </button>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div class="flex items-center space-x-2 mb-6">
                <button @click="filter = 'all'" :class="[
                    'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                    filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                ]">
                    Semua ({{ notifications.length }})
                </button>
                <button @click="filter = 'unread'" :class="[
                    'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                    filter === 'unread' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                ]">
                    Belum Dibaca ({{ localUnreadCount }})
                </button>
            </div>

            <!-- Loading -->
            <div v-if="loading" class="text-center py-12">
                <svg class="animate-spin h-8 w-8 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                </svg>
                <p class="text-sm text-gray-400 mt-2">Memuat notifikasi...</p>
            </div>

            <!-- Empty -->
            <div v-else-if="filteredNotifications.length === 0" class="text-center py-12">
                <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FeatherIcon name="bell-off" :size="40" class="text-gray-400" />
                </div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">Tidak ada notifikasi</h3>
                <p class="text-gray-500">Anda tidak memiliki notifikasi {{ filter === 'unread' ? 'yang belum dibaca' : '' }}</p>
            </div>

            <!-- Notifications List -->
            <div v-else class="space-y-3">
                <div v-for="notification in filteredNotifications" :key="notification.id"
                    :class="[
                        'flex items-start p-4 rounded-xl border transition-all hover:shadow-md',
                        notification.read ? 'bg-white border-gray-200' : 'bg-blue-50 border-blue-200'
                    ]">
                    <div :class="[
                        'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mr-4',
                        `bg-${getNotificationColor(notification.type)}-100`
                    ]">
                        <FeatherIcon :name="getNotificationIcon(notification.type)" :size="24"
                           :class="`text-${getNotificationColor(notification.type)}-600`" />
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-start justify-between">
                            <div class="flex-1">
                                <h3 :class="[
                                    'text-sm font-semibold mb-1',
                                    notification.read ? 'text-gray-900' : 'text-blue-900'
                                ]">
                                    {{ notification.title }}
                                </h3>
                                <p class="text-sm text-gray-600 mb-2">{{ notification.message }}</p>
                                <p class="text-xs text-gray-500">
                                    {{ DateTime.fromISO(notification.created_at).setLocale('id').toRelative() }}
                                </p>
                            </div>
                            <div class="flex items-center space-x-2 ml-4">
                                <button v-if="!notification.read" @click="markAsRead(notification.id)"
                                    class="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                    title="Tandai dibaca">
                                    <FeatherIcon name="check" :size="16" />
                                </button>
                                <button @click="deleteNotification(notification.id)"
                                    class="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                    title="Hapus">
                                    <FeatherIcon name="trash-2" :size="16" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
