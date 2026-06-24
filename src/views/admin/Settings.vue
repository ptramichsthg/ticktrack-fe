<script setup>
import { ref, onMounted, nextTick } from 'vue'
import feather from 'feather-icons'

const settings = ref({
    siteName: 'TickTrack',
    siteEmail: 'support@ticktrack.com',
    autoAssign: true,
    emailNotifications: true,
    slackIntegration: false,
    maintenanceMode: false,
    maxFileSize: 5,
    allowedFileTypes: '.jpg,.png,.pdf,.doc,.docx',
    ticketPrefix: 'TT',
    defaultPriority: 'medium',
    autoCloseAfter: 7
})

const saveSettings = () => {
    alert('Pengaturan berhasil disimpan')
}

const resetSettings = () => {
    if (confirm('Apakah Anda yakin ingin mereset pengaturan ke default?')) {
        settings.value = {
            siteName: 'TickTrack',
            siteEmail: 'support@ticktrack.com',
            autoAssign: true,
            emailNotifications: true,
            slackIntegration: false,
            maintenanceMode: false,
            maxFileSize: 5,
            allowedFileTypes: '.jpg,.png,.pdf,.doc,.docx',
            ticketPrefix: 'TT',
            defaultPriority: 'medium',
            autoCloseAfter: 7
        }
    }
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
            <h1 class="text-2xl font-bold text-gray-800">Pengaturan Sistem</h1>
            <p class="text-sm text-gray-500 mt-1">Konfigurasi sistem dan preferensi aplikasi</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Settings Form -->
            <div class="lg:col-span-2 space-y-6">
                <!-- General Settings -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <i data-feather="settings" class="w-5 h-5 mr-2"></i>
                        Pengaturan Umum
                    </h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Nama Aplikasi</label>
                            <input v-model="settings.siteName" type="text"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Email Support</label>
                            <input v-model="settings.siteEmail" type="email"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Prefix Tiket</label>
                            <input v-model="settings.ticketPrefix" type="text"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                    </div>
                </div>

                <!-- Ticket Settings -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <i data-feather="tag" class="w-5 h-5 mr-2"></i>
                        Pengaturan Tiket
                    </h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Prioritas Default</label>
                            <select v-model="settings.defaultPriority"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="low">Rendah</option>
                                <option value="medium">Sedang</option>
                                <option value="high">Tinggi</option>
                                <option value="urgent">Mendesak</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Auto Close Setelah (hari)</label>
                            <input v-model.number="settings.autoCloseAfter" type="number" min="1"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="text-sm font-medium text-gray-700">Auto Assign Tiket</p>
                                <p class="text-xs text-gray-500">Otomatis assign tiket ke admin tersedia</p>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input v-model="settings.autoAssign" type="checkbox" class="sr-only peer">
                                <div
                                    class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- File Upload Settings -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <i data-feather="upload" class="w-5 h-5 mr-2"></i>
                        Pengaturan Upload File
                    </h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Ukuran Maksimal (MB)</label>
                            <input v-model.number="settings.maxFileSize" type="number" min="1"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Tipe File yang Diizinkan</label>
                            <input v-model="settings.allowedFileTypes" type="text"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <p class="text-xs text-gray-500 mt-1">Pisahkan dengan koma (contoh: .jpg,.png,.pdf)</p>
                        </div>
                    </div>
                </div>

                <!-- Notification Settings -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <i data-feather="bell" class="w-5 h-5 mr-2"></i>
                        Pengaturan Notifikasi
                    </h3>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="text-sm font-medium text-gray-700">Email Notifikasi</p>
                                <p class="text-xs text-gray-500">Kirim notifikasi via email</p>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input v-model="settings.emailNotifications" type="checkbox" class="sr-only peer">
                                <div
                                    class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="text-sm font-medium text-gray-700">Integrasi Slack</p>
                                <p class="text-xs text-gray-500">Kirim notifikasi ke Slack</p>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input v-model="settings.slackIntegration" type="checkbox" class="sr-only peer">
                                <div
                                    class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="space-y-6">
                <!-- Save Actions -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Aksi</h3>
                    <div class="space-y-3">
                        <button @click="saveSettings"
                            class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                            <i data-feather="save" class="w-5 h-5 mr-2"></i>
                            Simpan Pengaturan
                        </button>
                        <button @click="resetSettings"
                            class="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                            <i data-feather="refresh-cw" class="w-5 h-5 mr-2"></i>
                            Reset ke Default
                        </button>
                    </div>
                </div>

                <!-- System Status -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Status Sistem</h3>
                    <div class="space-y-3">
                        <div class="flex items-center justify-between">
                            <span class="text-sm text-gray-600">Database</span>
                            <span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">Online</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="text-sm text-gray-600">Cache</span>
                            <span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">Active</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="text-sm text-gray-600">Storage</span>
                            <span class="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">75%</span>
                        </div>
                    </div>
                </div>

                <!-- Maintenance Mode -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Mode Maintenance</h3>
                    <div class="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                        <div>
                            <p class="text-sm font-medium text-gray-700">Maintenance Mode</p>
                            <p class="text-xs text-gray-500">Nonaktifkan akses user</p>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input v-model="settings.maintenanceMode" type="checkbox" class="sr-only peer">
                            <div
                                class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600">
                            </div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
