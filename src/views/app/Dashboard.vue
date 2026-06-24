<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'
import { useTicketStore } from '@/stores/ticket'
import { useDashboardStore } from '@/stores/dashboard'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import { debounce } from 'lodash'
import feather from 'feather-icons'
import { DateTime } from 'luxon'

const ticketStore = useTicketStore()
const dashboardStore = useDashboardStore()
const authStore = useAuthStore()
const { tickets, loading, success } = storeToRefs(ticketStore)
const { statistic } = storeToRefs(dashboardStore)
const { user } = storeToRefs(authStore)

const filters = ref({
    search: '',
    status: '',
    priority: '',
    date: '',
})

const renderIcons = async () => {
    await nextTick()
    feather.replace()
}

const fetchWithFilters = debounce(async () => {
    const params = {}
    if (filters.value.search) params.search = filters.value.search
    if (filters.value.status) params.status = filters.value.status
    if (filters.value.priority) params.priority = filters.value.priority
    if (filters.value.date) params.date = filters.value.date

    await ticketStore.fetchTickets(params)
    await renderIcons()
}, 400)

watch(filters, fetchWithFilters, { deep: true })

onMounted(async () => {
    await Promise.all([
        dashboardStore.fetchStatistics(),
        ticketStore.fetchTickets()
    ])
    await renderIcons()
})

const statusLabel = (status) => {
    const map = {
        open: 'Open',
        in_progress: 'In Progress',
        resolved: 'Resolved',
        rejected: 'Rejected',
    }
    return map[status] || status
}

const statusClass = (status) => {
    const map = {
        open: 'text-blue-700 bg-blue-50 border-blue-200',
        in_progress: 'text-yellow-700 bg-yellow-50 border-yellow-200',
        resolved: 'text-green-700 bg-green-50 border-green-200',
        rejected: 'text-red-700 bg-red-50 border-red-200',
    }
    return map[status] || 'text-gray-700 bg-gray-50 border-gray-200'
}

const priorityLabel = (priority) => {
    const map = { low: 'Rendah', medium: 'Sedang', high: 'Tinggi' }
    return map[priority] || priority
}

const priorityClass = (priority) => {
    const map = {
        low: 'text-green-700 bg-green-50 border-green-200',
        medium: 'text-yellow-700 bg-yellow-50 border-yellow-200',
        high: 'text-red-700 bg-red-50 border-red-200',
    }
    return map[priority] || 'text-gray-700 bg-gray-50 border-gray-200'
}

const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Selamat Pagi'
    if (hour < 15) return 'Selamat Siang'
    if (hour < 18) return 'Selamat Sore'
    return 'Selamat Malam'
}
</script>

<template>
    <div class="space-y-6">
        <!-- Welcome Section -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white">
            <div class="flex items-center justify-between">
                <div>
                    <h1 class="text-3xl font-bold mb-2">{{ getGreeting() }}, {{ user?.name }}</h1>
                    <p class="text-blue-100">Kelola tiket support Anda dengan mudah dan cepat</p>
                </div>
                <div class="hidden md:block">
                    <RouterLink :to="{ name: 'app.ticket.create' }"
                        class="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                        <i data-feather="plus" class="w-5 h-5 mr-2"></i>
                        Buat Tiket Baru
                    </RouterLink>
                </div>
            </div>
        </div>

        <!-- Statistics Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Total Tickets -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600 mb-1">Total Tiket</p>
                        <p class="text-3xl font-bold text-gray-900">{{ statistic?.total_tickets ?? 0 }}</p>
                    </div>
                    <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <i data-feather="inbox" class="w-6 h-6 text-blue-600"></i>
                    </div>
                </div>
            </div>

            <!-- Open Tickets -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600 mb-1">Open</p>
                        <p class="text-3xl font-bold text-blue-600">{{ statistic?.open_tickets ?? 0 }}</p>
                    </div>
                    <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <i data-feather="alert-circle" class="w-6 h-6 text-blue-600"></i>
                    </div>
                </div>
            </div>

            <!-- In Progress Tickets -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600 mb-1">In Progress</p>
                        <p class="text-3xl font-bold text-yellow-600">{{ statistic?.in_progress_tickets ?? 0 }}</p>
                    </div>
                    <div class="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                        <i data-feather="clock" class="w-6 h-6 text-yellow-600"></i>
                    </div>
                </div>
            </div>

            <!-- Resolved Tickets -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600 mb-1">Resolved</p>
                        <p class="text-3xl font-bold text-green-600">{{ statistic?.resolved_tickets ?? 0 }}</p>
                    </div>
                    <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <i data-feather="check-circle" class="w-6 h-6 text-green-600"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- Success Alert -->
        <div class="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-xl relative flex items-center justify-between shadow-sm"
            role="alert" v-if="success">
            <div class="flex items-center">
                <i data-feather="check-circle" class="w-5 h-5 mr-3 text-green-600"></i>
                <span class="font-medium">{{ success }}</span>
            </div>
            <button class="flex items-center justify-center hover:bg-green-100 rounded-lg p-1 transition-colors" @click="ticketStore.success = null">
                <i data-feather="x" class="w-5 h-5 text-green-600"></i>
            </button>
        </div>

        <!-- Filters Section -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100">
            <div class="p-6">
                <h2 class="text-lg font-semibold text-gray-900 mb-4">Filter Tiket</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div class="relative">
                        <input type="text" placeholder="Cari tiket..." v-model="filters.search"
                            class="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all">
                        <i data-feather="search" class="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5"></i>
                    </div>
                    <select v-model="filters.status"
                        class="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white">
                        <option value="">Semua Status</option>
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                    <select v-model="filters.priority"
                        class="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white">
                        <option value="">Semua Prioritas</option>
                        <option value="low">Rendah</option>
                        <option value="medium">Sedang</option>
                        <option value="high">Tinggi</option>
                    </select>
                    <select v-model="filters.date"
                        class="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white">
                        <option value="">Semua Tanggal</option>
                        <option value="today">Hari Ini</option>
                        <option value="week">Minggu Ini</option>
                        <option value="month">Bulan Ini</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- Mobile Create Button -->
        <div class="md:hidden fixed bottom-6 right-6 z-50">
            <RouterLink :to="{ name: 'app.ticket.create' }"
                class="flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all hover:shadow-xl">
                <i data-feather="plus" class="w-6 h-6"></i>
            </RouterLink>
        </div>

        <!-- Loading Skeleton -->
        <div v-if="loading" class="space-y-4">
            <div v-for="n in 3" :key="n" class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
                <div class="flex items-start justify-between">
                    <div class="flex-1">
                        <div class="h-6 bg-gray-200 rounded-lg w-2/3 mb-3"></div>
                        <div class="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
                        <div class="h-4 bg-gray-200 rounded w-full mb-2"></div>
                        <div class="h-4 bg-gray-200 rounded w-4/5"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Empty State -->
        <div v-else-if="!tickets || tickets.length === 0"
            class="bg-white rounded-xl shadow-sm border border-gray-100 p-16 text-center">
            <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i data-feather="inbox" class="w-10 h-10 text-gray-400"></i>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Belum ada tiket</h3>
            <p class="text-gray-500 mb-6 max-w-md mx-auto">Buat tiket baru untuk melaporkan masalah atau meminta bantuan dari tim support kami.</p>
            <RouterLink :to="{ name: 'app.ticket.create' }"
                class="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">
                <i data-feather="plus" class="w-5 h-5 mr-2"></i>
                Buat Tiket Pertama
            </RouterLink>
        </div>

        <!-- Ticket List -->
        <div v-else class="space-y-4">
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-200 overflow-hidden group"
                v-for="ticket in tickets" :key="ticket.code">
                <RouterLink :to="{ name: 'app.ticket.detail', params: { code: ticket.code } }" class="block">
                    <div class="p-6">
                        <div class="flex items-start justify-between">
                            <div class="flex-1 min-w-0">
                                <div class="flex items-center space-x-3 flex-wrap gap-y-2 mb-3">
                                    <h3 class="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                        {{ ticket.title }}
                                    </h3>
                                    <span :class="['px-3 py-1 text-xs font-semibold rounded-lg border', statusClass(ticket.status)]">
                                        {{ statusLabel(ticket.status) }}
                                    </span>
                                    <span :class="['px-3 py-1 text-xs font-semibold rounded-lg border', priorityClass(ticket.priority)]">
                                        {{ priorityLabel(ticket.priority) }}
                                    </span>
                                </div>
                                <p class="text-sm text-gray-500 mb-3 flex items-center">
                                    <span class="font-mono font-medium text-gray-700">#{{ ticket.code }}</span>
                                    <span class="mx-2">•</span>
                                    <span>Dibuat {{ DateTime.fromISO(ticket.created_at).setLocale('id').toRelative() }}</span>
                                </p>
                                <p class="text-sm text-gray-600 mb-4 line-clamp-2">{{ ticket.description }}</p>
                                <div class="flex items-center space-x-6">
                                    <div class="flex items-center text-sm text-gray-500">
                                        <div class="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mr-2">
                                            <i data-feather="message-square" class="w-4 h-4 text-blue-600"></i>
                                        </div>
                                        <span class="font-medium">{{ ticket.ticket_replies?.length ?? 0 }} balasan</span>
                                    </div>
                                    <div class="flex items-center text-sm text-gray-500">
                                        <div class="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center mr-2">
                                            <i data-feather="clock" class="w-4 h-4 text-gray-600"></i>
                                        </div>
                                        <span>Update {{ DateTime.fromISO(ticket.updated_at).setLocale('id').toRelative() }}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="ml-6 flex-shrink-0">
                                <div class="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                                    <i data-feather="chevron-right" class="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </RouterLink>
            </div>
        </div>
    </div>
</template>
