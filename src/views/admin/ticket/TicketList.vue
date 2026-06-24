<script setup>
import { ref, onMounted, watch } from 'vue'
import { useTicketStore } from '@/stores/ticket'
import { storeToRefs } from 'pinia'
import { debounce } from 'lodash'
import FeatherIcon from '@/components/FeatherIcon.vue'
import { DateTime } from 'luxon'

const ticketStore = useTicketStore()
const { tickets, loading, success } = storeToRefs(ticketStore)

const filters = ref({
    search: '',
    status: '',
    priority: '',
    date: '',
})

const deleteConfirm = ref({
    show: false,
    ticketCode: null,
    ticketTitle: '',
})

const capitalize = (str) => {
    if (!str) return ''
    return str.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

const fetchWithFilters = debounce(async () => {
    const params = {}
    if (filters.value.search) params.search = filters.value.search
    if (filters.value.status) params.status = filters.value.status
    if (filters.value.priority) params.priority = filters.value.priority
    if (filters.value.date) params.date = filters.value.date
    await ticketStore.fetchTickets(params)
}, 400)

const showDeleteConfirm = (ticket) => {
    deleteConfirm.value = {
        show: true,
        ticketCode: ticket.code,
        ticketTitle: ticket.title,
    }
}

const cancelDelete = () => {
    deleteConfirm.value = {
        show: false,
        ticketCode: null,
        ticketTitle: '',
    }
}

const confirmDelete = async () => {
    const success = await ticketStore.deleteTicket(deleteConfirm.value.ticketCode)
    if (success) {
        cancelDelete()
    }
}

watch(filters, fetchWithFilters, { deep: true })

onMounted(async () => {
    await ticketStore.fetchTickets()
})
</script>

<template>
    <!-- Success Alert -->
    <div v-if="success"
        class="mb-6 bg-green-50 border-l-4 border-green-500 text-green-700 px-4 py-3 rounded-lg flex items-center justify-between shadow-sm">
        <div class="flex items-center">
            <FeatherIcon name="check-circle" :size="20" class="mr-3 text-green-600" />
            <span class="font-medium">{{ success }}</span>
        </div>
        <button class="flex items-center justify-center hover:bg-green-100 rounded-lg p-1 transition-colors"
            @click="ticketStore.success = null">
            <FeatherIcon name="x" :size="20" class="text-green-600" />
        </button>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="deleteConfirm.show" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
            <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                    <FeatherIcon name="alert-triangle" :size="24" class="text-red-600" />
                </div>
                <h3 class="text-xl font-bold text-gray-900">Konfirmasi Hapus</h3>
            </div>
            <p class="text-gray-600 mb-2">Apakah Anda yakin ingin menghapus tiket ini?</p>
            <p class="text-sm text-gray-500 mb-6">
                <span class="font-semibold">#{{ deleteConfirm.ticketCode }}</span> - {{ deleteConfirm.ticketTitle }}
            </p>
            <div class="flex gap-3">
                <button @click="cancelDelete"
                    class="flex-1 px-4 py-2.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors">
                    Batal
                </button>
                <button @click="confirmDelete"
                    class="flex-1 px-4 py-2.5 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
                    <FeatherIcon name="trash-2" :size="18" />
                    Hapus
                </button>
            </div>
        </div>
    </div>

    <!-- Filters and Actions -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <!-- Search -->
                <div class="relative">
                    <input type="text" v-model="filters.search" placeholder="Cari tiket..."
                        class="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    <div class="absolute left-3 top-2.5">
                        <FeatherIcon name="search" :size="16" class="text-gray-400" />
                    </div>
                </div>
                <!-- Status Filter -->
                <select v-model="filters.status"
                    class="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    <option value="">Semua Status</option>
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="rejected">Rejected</option>
                </select>
                <!-- Priority Filter -->
                <select v-model="filters.priority"
                    class="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    <option value="">Semua Prioritas</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
                <!-- Date Filter -->
                <select v-model="filters.date"
                    class="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    <option value="">Semua Tanggal</option>
                    <option value="today">Hari Ini</option>
                    <option value="week">Minggu Ini</option>
                    <option value="month">Bulan Ini</option>
                </select>
            </div>
        </div>
    </div>

    <!-- Tickets Table -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100">
        <!-- Loading -->
        <div v-if="loading" class="p-8 text-center">
            <svg class="animate-spin h-7 w-7 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
            <p class="text-sm text-gray-400 mt-2">Memuat tiket...</p>
        </div>

        <!-- Empty -->
        <div v-else-if="!tickets || tickets.length === 0" class="p-12 text-center">
            <FeatherIcon name="inbox" :size="48" class="text-gray-300 mx-auto mb-3" />
            <p class="text-gray-500 font-medium">Tidak ada tiket ditemukan</p>
            <p class="text-sm text-gray-400 mt-1">Coba ubah filter pencarian Anda</p>
        </div>

        <!-- Table -->
        <div v-else class="overflow-x-auto">
            <table class="w-full">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Tiket</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pelapor</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prioritas</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-100">
                    <tr v-for="ticket in tickets" :key="ticket.code" class="hover:bg-gray-50 transition-colors">
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">#{{ ticket.code }}</td>
                        <td class="px-6 py-4">
                            <div class="text-sm text-gray-800 max-w-xs truncate">{{ ticket.title }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                <img :src="`https://ui-avatars.com/api/?name=${ticket.user?.name}&background=0D8ABC&color=fff`"
                                    :alt="ticket.user?.name" class="w-6 h-6 rounded-full">
                                <span class="ml-2 text-sm text-gray-800">{{ ticket.user?.name }}</span>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="px-3 py-1 text-xs font-medium rounded-full" :class="{
                                'text-blue-700 bg-blue-100': ticket.status === 'open',
                                'text-yellow-700 bg-yellow-100': ticket.status === 'in_progress',
                                'text-green-700 bg-green-100': ticket.status === 'resolved',
                                'text-red-700 bg-red-100': ticket.status === 'rejected',
                            }">
                                {{ capitalize(ticket.status) }}
                            </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="px-3 py-1 text-xs font-medium rounded-full" :class="{
                                'text-red-700 bg-red-100': ticket.priority === 'high',
                                'text-yellow-700 bg-yellow-100': ticket.priority === 'medium',
                                'text-green-700 bg-green-100': ticket.priority === 'low',
                            }">
                                {{ capitalize(ticket.priority) }}
                            </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {{ DateTime.fromISO(ticket.created_at).setLocale('id').toFormat('dd MMM yyyy, HH:mm') }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm">
                            <div class="flex items-center gap-2">
                                <RouterLink :to="{ name: 'admin.ticket.detail', params: { code: ticket.code } }"
                                    class="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
                                    <FeatherIcon name="message-square" :size="16" class="mr-1.5" />
                                    Jawab
                                </RouterLink>
                                <button @click="showDeleteConfirm(ticket)"
                                    class="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors">
                                    <FeatherIcon name="trash-2" :size="16" class="mr-1.5" />
                                    Hapus
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped>
@keyframes fade-in {
    from {
        opacity: 0;
        transform: scale(0.95);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

.animate-fade-in {
    animation: fade-in 0.2s ease-out;
}
</style>