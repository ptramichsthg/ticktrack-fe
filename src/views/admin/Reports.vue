<script setup>
import { ref, onMounted, nextTick, watch, computed } from 'vue'
import { useReportStore } from '@/stores/report'
import feather from 'feather-icons'
import Chart from 'chart.js/auto'

const reportStore = useReportStore()

const reportType = ref('monthly')
const selectedMonth = ref(new Date().getMonth() + 1) // 1-12
const selectedYear = ref(new Date().getFullYear())

let ticketTrendChart = null
let categoryChart = null

const stats = computed(() => reportStore.statistics)
const loading = computed(() => reportStore.loading)

const loadReports = async () => {
    try {
        await reportStore.fetchReports({
            type: reportType.value,
            month: selectedMonth.value,
            year: selectedYear.value
        })
        
        await nextTick()
        buildTicketTrendChart()
        buildCategoryChart()
        feather.replace()
    } catch (error) {
        alert(error.response?.data?.message || 'Gagal memuat data laporan')
    }
}

const buildTicketTrendChart = () => {
    const ctx = document.getElementById('ticketTrendChart')
    if (!ctx) return

    if (ticketTrendChart) ticketTrendChart.destroy()

    const trendData = reportStore.trend

    ticketTrendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: trendData.labels,
            datasets: [
                {
                    label: 'Tiket Dibuat',
                    data: trendData.created,
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Tiket Selesai',
                    data: trendData.resolved,
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top' }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    })
}

const buildCategoryChart = () => {
    const ctx = document.getElementById('categoryChart')
    if (!ctx) return

    if (categoryChart) categoryChart.destroy()

    const categoryData = reportStore.categories

    categoryChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: categoryData.labels,
            datasets: [{
                label: 'Jumlah Tiket',
                data: categoryData.data,
                backgroundColor: categoryData.colors.length > 0 
                    ? categoryData.colors 
                    : ['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EF4444', '#6B7280']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    })
}

const exportReport = () => {
    alert('Fitur export laporan akan segera tersedia')
}

watch([reportType, selectedMonth, selectedYear], () => {
    loadReports()
})

onMounted(async () => {
    await loadReports()
})
</script>

<template>
    <div>
        <!-- Header -->
        <div class="mb-6">
            <h1 class="text-2xl font-bold text-gray-800">Laporan & Statistik</h1>
            <p class="text-sm text-gray-500 mt-1">Analisis performa dan tren tiket support</p>
        </div>

        <!-- Filters -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tipe Laporan</label>
                    <select v-model="reportType"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="daily">Harian</option>
                        <option value="weekly">Mingguan</option>
                        <option value="monthly">Bulanan</option>
                        <option value="yearly">Tahunan</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Bulan</label>
                    <select v-model="selectedMonth"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option :value="1">Januari</option>
                        <option :value="2">Februari</option>
                        <option :value="3">Maret</option>
                        <option :value="4">April</option>
                        <option :value="5">Mei</option>
                        <option :value="6">Juni</option>
                        <option :value="7">Juli</option>
                        <option :value="8">Agustus</option>
                        <option :value="9">September</option>
                        <option :value="10">Oktober</option>
                        <option :value="11">November</option>
                        <option :value="12">Desember</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tahun</label>
                    <select v-model="selectedYear"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option :value="2026">2026</option>
                        <option :value="2025">2025</option>
                        <option :value="2024">2024</option>
                        <option :value="2023">2023</option>
                    </select>
                </div>
                <div class="flex items-end">
                    <button @click="exportReport"
                        class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                        <i data-feather="download" class="w-5 h-5 mr-2"></i>
                        Export PDF
                    </button>
                </div>
            </div>
        </div>

        <!-- Stats Cards -->
        <div v-if="loading" class="text-center py-8">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p class="mt-2 text-sm text-gray-500">Memuat data laporan...</p>
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600">Total Tiket</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.total_tickets }}</h3>
                    </div>
                    <div class="p-3 bg-blue-50 rounded-lg">
                        <i data-feather="tag" class="w-6 h-6 text-blue-600"></i>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600">Tiket Selesai</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.resolved_tickets }}</h3>
                    </div>
                    <div class="p-3 bg-green-50 rounded-lg">
                        <i data-feather="check-circle" class="w-6 h-6 text-green-600"></i>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600">Rata-rata Waktu</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.avg_resolution_time }}h</h3>
                    </div>
                    <div class="p-3 bg-purple-50 rounded-lg">
                        <i data-feather="clock" class="w-6 h-6 text-purple-600"></i>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-600">Kepuasan</p>
                        <h3 class="text-2xl font-bold text-gray-800 mt-1">{{ stats.satisfaction_rate }}%</h3>
                    </div>
                    <div class="p-3 bg-yellow-50 rounded-lg">
                        <i data-feather="star" class="w-6 h-6 text-yellow-600"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- Charts -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Ticket Trend -->
            <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 class="text-lg font-semibold text-gray-800 mb-4">Tren Tiket</h3>
                <div style="height: 300px;">
                    <canvas id="ticketTrendChart"></canvas>
                </div>
            </div>

            <!-- Category Distribution -->
            <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 class="text-lg font-semibold text-gray-800 mb-4">Distribusi Kategori</h3>
                <div style="height: 300px;">
                    <canvas id="categoryChart"></canvas>
                </div>
            </div>
        </div>
    </div>
</template>
