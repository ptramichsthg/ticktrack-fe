<script setup>
import { ref, onMounted, nextTick, computed } from 'vue'
import feather from 'feather-icons'
import { DateTime } from 'luxon'

const notifications = ref([
    {
        id: 1,
        type: 'ticket_reply',
        title: 'Balasan baru pada tiket Anda',
        message: 'Admin telah membalas tiket #TK-001',
        read: false,
        created_at: '2024-05-15T10:30:00',
    },
    {
        id: 2,
        type: 'ticket_status',
        title: 'Status tiket diperbarui',
        message: 'Tiket #TK-002 telah diubah menjadi "In Progress"',
        read: false,
        created_at: '2024-05-15T09:15:00',
    },
    {
        id: 3,
        type: 'ticket_resolved',
        title: 'Tiket diselesaikan',
        message: 'Tiket #TK-003 telah diselesaikan oleh admin',
        read: true,
        created_at: '2024-05-14T16:45:00',
    },
])

const filter = ref('all')

const filteredNotifications = computed(() => {
    if (filter.value === 'unread') {
        return notifications.value.filter(n => !n.read)
    }
    return notifications.value
})

const unreadCount = computed(() => {
    return notifications.value.filter(n => !n.read).length
})

const renderIcons = async () => {
    await nextTick()
    feather.replace()
}

onMounted(async () => {
    await renderIcons()
})

const markAsRead = (id) => {
    const notification = notifications.value.find(n => n.id === id)
    if (notification) {
        notification.read = true
    }
}

const markAllAsRead = () => {
    notifications.value.forEach(n => n.read = true)
}

const deleteNotification = (id) => {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index !== -1) {
        notifications.value.splice(index, 1)
    }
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
        <div class="flex items-center justify-between">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">Notifikasi</h1>
                <p class="text-sm text-gray-500 mt-1">Kelola dan lihat semua notifikasi Anda</p>
            </div>
            <button @click="markAllAsRead" v-if="unreadCount > 0"
                class="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <i data-feather="check-double" class="w-4 h-4 mr-2"></i>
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
                    Belum Dibaca ({{ unreadCount }})
                </button>
            </div>

            <div v-if="filteredNotifications.length === 0" class="text-center py-12">
                <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i data-feather="bell-off" class="w-10 h-10 text-gray-400"></i>
                </div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">Tidak ada notifikasi</h3>
                <p class="text-gray-500">Anda tidak memiliki notifikasi {{ filter === 'unread' ? 'yang belum dibaca' : '' }}</p>
            </div>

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
                        <i :data-feather="getNotificationIcon(notification.type)" 
                           :class="['w-6 h-6', `text-${getNotificationColor(notification.type)}-600`]"></i>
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
                                    <i data-feather="check" class="w-4 h-4"></i>
                                </button>
                                <button @click="deleteNotification(notification.id)"
                                    class="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                    title="Hapus">
                                    <i data-feather="trash-2" class="w-4 h-4"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
