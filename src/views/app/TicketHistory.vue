<script setup>
import { ref, onMounted, nextTick, computed } from 'vue'
import { useRouter } from 'vue-router'
import feather from 'feather-icons'
import { DateTime } from 'luxon'

const router = useRouter()

const tickets = ref([
    {
        code: 'TK-001',
        title: 'Tidak bisa login ke aplikasi',
        status: 'resolved',
        priority: 'high',
        category: 'Teknis',
        created_at: '2024-05-10T10:30:00',
        updated_at: '2024-05-12T15:45:00',
        replies_count: 5
    },
    {
        code: 'TK-002',
        title: 'Pertanyaan tentang billing',
        status: 'resolved',
        priority: 'medium',
        category: 'Billing',
        created_at: '2024-05-08T14:20:00',
        updated_at: '2024-05-09T09:30:00',
        replies_count: 3
    },
    {
        code: 'TK-003',
        title: 'Request fitur export data',
        status: 'in_progress',
        priority: 'low',
        category: 'Fitur',
        created_at: '2024-05-15T08:15:00',
        updated_at: '2024-05-15T16:20:00',
        replies_count: 2
    },
    {
        code: 'TK-004',
        title: 'Bug pada halaman dashboard',
        status: 'open',
        priority: 'urgent',
        category: 'Bug',
        created_at: '2024-05-16T11:00:00',
        updated_at: '2024-05-16T11:00:00',
        replies_count: 0
    },
    {
        code: 'TK-005',
        title: 'Lupa password akun',
        status: 'rejected',
        priority: 'medium',
        category: 'Akun',
        created_at: '2024-05-05T09:45:00',
        updated_at: '2024-05-05T10:30:00',
        replies_count: 1
    },
])

const searchQuery = ref('')
const selectedStatus = ref('all')
const selectedPriority = ref('all')
const selectedCategory = ref('all')
const sortBy = ref('newest')

const filteredTickets = computed(() => {
    let result = tickets.value.filter(ticket => {
        const matchSearch = ticket.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
            ticket.code.toLowerCase().includes(searchQuery.value.toLowerCase())
        const matchStatus = selectedStatus.value === 'all' || ticket.status === selectedStatus.value
        const matchPriority = selectedPriority.value === 'all' || ticket.priority === selectedPriority.value
        const matchCategory = selectedCategory.value === 'all' || ticket.category === selectedCategory.value
        return matchSearch && matchStatus && matchPriority && matchCategory
    })

    // Sort
    if (sortBy.value === 'newest') {
        result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    } else if (sortBy.value === 'oldest') {
        result.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    } else if (sortBy.value === 'updated') {
        result.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    }

    return result
})

const stats = computed(() => {
    return {
        total: tickets.value.length,
        open: tickets.value.filter(t => t.status === 'open').length,
        in_progress: tickets.value.filter(t => t.status === 'in_progress').length,
        resolved: tickets.value.filter(t => t.status === 'resolved').length,
        rejected: tickets.value.filter(t => t.status === 'rejected').length,
    }
})

const getStatusClass = (status) => {
    const classes = {
        open: 'bg-blue-100 text-blue-700',
        in_progress: 'bg-yellow-100 text-yellow-700',
        resolved: 'bg-green-100 text-green-700',
        rejected: 'bg-red-100 text-red-700',
    }
    return classes[status] || 'bg-gray-100 text-gray-700'
}

const getPriorityClass = (priority) => {
    const classes = {
        low: 'bg-gray-100 text-gray-700',
        medium: 'bg-blue-100 text-blue-700',
        high: 'bg-orange-100 text-orange-700',
        urgent: 'bg-red-100 text-red-700',
    }
    return classes[priority] || 'bg-gray-100 text-gray-700'
}

const capitalize = (str) => {
    if (!str) return ''
    return str.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

const viewTicket = (code) => {
    router.push({ name: 'app.ticket.detail', params: { code } })
}

onMounted(async () => {
    await nextTick()
    feather.replace()
})
</script>

<template>
    <div>
        <!-- Header -->
        <div class="mb-6">
            <h1 class="text-2xl font-bold text-gray-800">Riwayat Tiket</h1>
            <p class="text-sm text-gray-500 mt-1">Lihat semua tiket yang pernah Anda buat</p>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div class="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-medium text-gray-600">Total</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.total }}</h3>
                    </div>
                    <div class="p-2 bg-gray-50 rounded-lg">
                        <i data-feather="tag" class="w-5 h-5 text-gray-600"></i>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-medium text-gray-600">Open</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.open }}</h3>
                    </div>
                    <div class="p-2 bg-blue-50 rounded-lg">
                        <i data-feather="circle" class="w-5 h-5 text-blue-600"></i>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-medium text-gray-600">Progress</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.in_progress }}</h3>
                    </div>
                    <div class="p-2 bg-yellow-50 rounded-lg">
                        <i data-feather="clock" class="w-5 h-5 text-yellow-600"></i>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-medium text-gray-600">Selesai</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.resolved }}</h3>
                    </div>
                    <div class="p-2 bg-green-50 rounded-lg">
                        <i data-feather="check-circle" class="w-5 h-5 text-green-600"></i>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-medium text-gray-600">Ditolak</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.rejected }}</h3>
                    </div>
                    <div class="p-2 bg-red-50 rounded-lg">
                        <i data-feather="x-circle" class="w-5 h-5 text-red-600"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- Filters -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
            <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Cari Tiket</label>
                    <div class="relative">
                        <i data-feather="search" class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
                        <input v-model="searchQuery" type="text" placeholder="Cari berdasarkan judul atau kode..."
                            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select v-model="selectedStatus"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="all">Semua Status</option>
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Prioritas</label>
                    <select v-model="selectedPriority"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="all">Semua Prioritas</option>
                        <option value="low">Rendah</option>
                        <option value="medium">Sedang</option>
                        <option value="high">Tinggi</option>
                        <option value="urgent">Mendesak</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Urutkan</label>
                    <select v-model="sortBy"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="newest">Terbaru</option>
                        <option value="oldest">Terlama</option>
                        <option value="updated">Terakhir Diupdate</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- Tickets List -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div v-if="filteredTickets.length === 0" class="p-12 text-center">
                <i data-feather="inbox" class="w-16 h-16 text-gray-300 mx-auto mb-4"></i>
                <p class="text-gray-500">Tidak ada tiket ditemukan</p>
            </div>
            <div v-else class="divide-y divide-gray-100">
                <div v-for="ticket in filteredTickets" :key="ticket.code"
                    class="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                    @click="viewTicket(ticket.code)">
                    <div class="flex items-start justify-between">
                        <div class="flex-1">
                            <div class="flex items-center space-x-3 mb-2">
                                <h3 class="text-base font-semibold text-gray-800">{{ ticket.title }}</h3>
                                <span class="px-2 py-1 text-xs font-medium rounded-full" :class="getStatusClass(ticket.status)">
                                    {{ capitalize(ticket.status) }}
                                </span>
                            </div>
                            <p class="text-sm text-gray-500 mb-3">#{{ ticket.code }}</p>
                            <div class="flex flex-wrap items-center gap-3">
                                <span class="px-2 py-1 text-xs font-medium rounded-full" :class="getPriorityClass(ticket.priority)">
                                    {{ capitalize(ticket.priority) }}
                                </span>
                                <span class="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                                    {{ ticket.category }}
                                </span>
                                <span class="text-xs text-gray-500 flex items-center">
                                    <i data-feather="message-square" class="w-3 h-3 mr-1"></i>
                                    {{ ticket.replies_count }} balasan
                                </span>
                                <span class="text-xs text-gray-500 flex items-center">
                                    <i data-feather="calendar" class="w-3 h-3 mr-1"></i>
                                    {{ DateTime.fromISO(ticket.created_at).setLocale('id').toRelative() }}
                                </span>
                            </div>
                        </div>
                        <button class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                            <i data-feather="chevron-right" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
