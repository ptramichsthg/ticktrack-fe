<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'
import { useDashboardStore } from '@/stores/dashboard'
import { useTicketStore } from '@/stores/ticket'
import { storeToRefs } from 'pinia'
import feather from 'feather-icons'
import { DateTime } from 'luxon'
import Chart from 'chart.js/auto'

const dashboardStore = useDashboardStore()
const ticketStore = useTicketStore()
const { statistic } = storeToRefs(dashboardStore)
const { tickets } = storeToRefs(ticketStore)

let chart = null

const toggleTicketMenu = (ticket) => {
    ticket.showMenu = !ticket.showMenu
}

const capitalize = (str) => {
    if (!str) return ''
    return str.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

const buildChart = (data) => {
    const ctx = document.getElementById('statusChart')
    if (!ctx) return

    if (chart) chart.destroy()

    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Open', 'In Progress', 'Resolved', 'Rejected'],
            datasets: [{
                data: [
                    data?.open_tickets ?? 0,
                    data?.in_progress_tickets ?? 0,
                    data?.resolved_tickets ?? 0,
                    data?.rejected_tickets ?? 0,
                ],
                backgroundColor: ['#3B82F6', '#F59E0B', '#10B981', '#EF4444'],
                borderWidth: 0,
                hoverOffset: 4,
            }],
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom', labels: { padding: 16, font: { size: 12 } } },
            },
            cutout: '65%',
        },
    })
}

watch(statistic, (val) => {
    if (val) buildChart(val)
})

onMounted(async () => {
    await Promise.all([
        dashboardStore.fetchStatistics(),
        ticketStore.fetchTickets({ per_page: 10 }),
    ])
    await nextTick()
    feather.replace()
    if (statistic.value) buildChart(statistic.value)
})
</script>

<template>
    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">Total Tiket</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ statistic?.total_tickets ?? '—' }}</h3>
                </div>
                <div class="p-3 bg-blue-50 rounded-lg">
                    <i data-feather="tag" class="w-6 h-6 text-blue-600"></i>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-green-500 flex items-center">
                    <i data-feather="trending-up" class="w-4 h-4 mr-1"></i>12%
                </span>
                <span class="text-gray-500 ml-2">vs bulan lalu</span>
            </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">Tiket Aktif</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ statistic?.active_tickets ?? '—' }}</h3>
                </div>
                <div class="p-3 bg-yellow-50 rounded-lg">
                    <i data-feather="clock" class="w-6 h-6 text-yellow-600"></i>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-red-500 flex items-center">
                    <i data-feather="trending-down" class="w-4 h-4 mr-1"></i>3%
                </span>
                <span class="text-gray-500 ml-2">vs bulan lalu</span>
            </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">Selesai</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ statistic?.resolved_tickets ?? '—' }}</h3>
                </div>
                <div class="p-3 bg-green-50 rounded-lg">
                    <i data-feather="check-circle" class="w-6 h-6 text-green-600"></i>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-green-500 flex items-center">
                    <i data-feather="trending-up" class="w-4 h-4 mr-1"></i>8%
                </span>
                <span class="text-gray-500 ml-2">vs bulan lalu</span>
            </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">Rata-rata Waktu</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">
                        {{ statistic?.avg_resolution_time ?? '—' }} <span class="text-base font-normal">Jam</span>
                    </h3>
                </div>
                <div class="p-3 bg-purple-50 rounded-lg">
                    <i data-feather="activity" class="w-6 h-6 text-purple-600"></i>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-green-500 flex items-center">
                    <i data-feather="trending-down" class="w-4 h-4 mr-1"></i>15%
                </span>
                <span class="text-gray-500 ml-2">vs bulan lalu</span>
            </div>
        </div>
    </div>

    <!-- Charts and Recent Tickets -->
    <div class="grid grid-cols-12 gap-6">
        <!-- Recent Tickets -->
        <div class="col-span-12 lg:col-span-8 bg-white rounded-xl shadow-sm border border-gray-100">
            <div class="p-6 border-b border-gray-100">
                <div class="flex items-center justify-between">
                    <h3 class="text-lg font-semibold text-gray-800">Tiket Terbaru</h3>
                    <RouterLink :to="{ name: 'admin.ticket' }" class="text-sm text-blue-600 hover:text-blue-800 font-medium">
                        Lihat Semua
                    </RouterLink>
                </div>
            </div>
            <div class="divide-y divide-gray-100">
                <!-- Empty -->
                <div v-if="!tickets || tickets.length === 0" class="p-8 text-center">
                    <i data-feather="inbox" class="w-10 h-10 text-gray-300 mx-auto mb-2"></i>
                    <p class="text-sm text-gray-400">Belum ada tiket</p>
                </div>
                <!-- Ticket rows -->
                <div v-for="ticket in tickets" :key="ticket.code" class="p-4 hover:bg-gray-50 transition-colors">
                    <div class="flex items-center justify-between">
                        <div>
                            <h4 class="text-sm font-medium text-gray-800">{{ ticket.title }}</h4>
                            <p class="text-xs text-gray-500 mt-1">#{{ ticket.code }}</p>
                            <div class="flex items-center mt-2 space-x-2">
                                <span class="px-2 py-1 text-xs font-medium rounded-full" :class="{
                                    'text-blue-700 bg-blue-100': ticket.status === 'open',
                                    'text-yellow-700 bg-yellow-100': ticket.status === 'in_progress',
                                    'text-green-700 bg-green-100': ticket.status === 'resolved',
                                    'text-red-700 bg-red-100': ticket.status === 'rejected',
                                }">
                                    {{ capitalize(ticket.status) }}
                                </span>
                                <span class="text-xs text-gray-500">
                                    {{ DateTime.fromISO(ticket.created_at).setLocale('id').toRelative() }}
                                </span>
                            </div>
                        </div>
                        <div class="relative">
                            <button @click="toggleTicketMenu(ticket)" class="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100">
                                <i data-feather="more-vertical" class="w-5 h-5"></i>
                            </button>
                            <div v-show="ticket.showMenu"
                                class="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                                <RouterLink :to="{ name: 'admin.ticket.detail', params: { code: ticket.code } }"
                                    class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                    <i data-feather="eye" class="w-4 h-4 mr-2"></i>
                                    Lihat Detail
                                </RouterLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Status Distribution Chart -->
        <div class="col-span-12 lg:col-span-4 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Distribusi Status</h3>
            <canvas id="statusChart" height="300"></canvas>
        </div>
    </div>
</template>