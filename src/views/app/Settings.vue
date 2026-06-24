<script setup>
import { ref, onMounted, nextTick } from 'vue'
import feather from 'feather-icons'

const settings = ref({
    emailNotifications: true,
    pushNotifications: false,
    ticketUpdates: true,
    ticketReplies: true,
    systemAnnouncements: true,
    language: 'id',
    timezone: 'Asia/Jakarta',
    theme: 'light',
})

const saveSettings = () => {
    alert('Pengaturan berhasil disimpan')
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
            <h1 class="text-2xl font-bold text-gray-800">Pengaturan</h1>
            <p class="text-sm text-gray-500 mt-1">Kelola preferensi dan pengaturan akun Anda</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Settings Form -->
            <div class="lg:col-span-2 space-y-6">
                <!-- Notification Settings -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <i data-feather="bell" class="w-5 h-5 mr-2"></i>
                        Notifikasi
                    </h3>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="text-sm font-medium text-gray-700">Email Notifikasi</p>
                                <p class="text-xs text-gray-500">Terima notifikasi via email</p>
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
                                <p class="text-sm font-medium text-gray-700">Push Notifikasi</p>
                                <p class="text-xs text-gray-500">Terima notifikasi push di browser</p>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input v-model="settings.pushNotifications" type="checkbox" class="sr-only peer">
                                <div
                                    class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="text-sm font-medium text-gray-700">Update Tiket</p>
                                <p class="text-xs text-gray-500">Notifikasi saat status tiket berubah</p>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input v-model="settings.ticketUpdates" type="checkbox" class="sr-only peer">
                                <div
                                    class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="text-sm font-medium text-gray-700">Balasan Tiket</p>
                                <p class="text-xs text-gray-500">Notifikasi saat ada balasan baru</p>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input v-model="settings.ticketReplies" type="checkbox" class="sr-only peer">
                                <div
                                    class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="text-sm font-medium text-gray-700">Pengumuman Sistem</p>
                                <p class="text-xs text-gray-500">Notifikasi maintenance dan update</p>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input v-model="settings.systemAnnouncements" type="checkbox" class="sr-only peer">
                                <div
                                    class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Appearance Settings -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <i data-feather="monitor" class="w-5 h-5 mr-2"></i>
                        Tampilan
                    </h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Tema</label>
                            <div class="grid grid-cols-3 gap-3">
                                <button @click="settings.theme = 'light'"
                                    :class="[
                                        'p-4 border-2 rounded-lg transition-all',
                                        settings.theme === 'light'
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                    ]">
                                    <i data-feather="sun" class="w-6 h-6 mx-auto mb-2 text-gray-700"></i>
                                    <p class="text-xs font-medium text-gray-700">Terang</p>
                                </button>
                                <button @click="settings.theme = 'dark'"
                                    :class="[
                                        'p-4 border-2 rounded-lg transition-all',
                                        settings.theme === 'dark'
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                    ]">
                                    <i data-feather="moon" class="w-6 h-6 mx-auto mb-2 text-gray-700"></i>
                                    <p class="text-xs font-medium text-gray-700">Gelap</p>
                                </button>
                                <button @click="settings.theme = 'auto'"
                                    :class="[
                                        'p-4 border-2 rounded-lg transition-all',
                                        settings.theme === 'auto'
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                    ]">
                                    <i data-feather="smartphone" class="w-6 h-6 mx-auto mb-2 text-gray-700"></i>
                                    <p class="text-xs font-medium text-gray-700">Auto</p>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Regional Settings -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <i data-feather="globe" class="w-5 h-5 mr-2"></i>
                        Regional
                    </h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Bahasa</label>
                            <select v-model="settings.language"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="id">Bahasa Indonesia</option>
                                <option value="en">English</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Zona Waktu</label>
                            <select v-model="settings.timezone"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="Asia/Jakarta">WIB - Jakarta (GMT+7)</option>
                                <option value="Asia/Makassar">WITA - Makassar (GMT+8)</option>
                                <option value="Asia/Jayapura">WIT - Jayapura (GMT+9)</option>
                            </select>
                        </div>
                    </div>
                </div>

                <!-- Privacy Settings -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <i data-feather="shield" class="w-5 h-5 mr-2"></i>
                        Privasi & Keamanan
                    </h3>
                    <div class="space-y-3">
                        <RouterLink :to="{ name: 'app.profile' }"
                            class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <div class="flex items-center">
                                <i data-feather="key" class="w-5 h-5 text-gray-600 mr-3"></i>
                                <div>
                                    <p class="text-sm font-medium text-gray-700">Ubah Password</p>
                                    <p class="text-xs text-gray-500">Update password akun Anda</p>
                                </div>
                            </div>
                            <i data-feather="chevron-right" class="w-5 h-5 text-gray-400"></i>
                        </RouterLink>
                        <button
                            class="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <div class="flex items-center">
                                <i data-feather="smartphone" class="w-5 h-5 text-gray-600 mr-3"></i>
                                <div>
                                    <p class="text-sm font-medium text-gray-700">Sesi Aktif</p>
                                    <p class="text-xs text-gray-500">Kelola perangkat yang login</p>
                                </div>
                            </div>
                            <i data-feather="chevron-right" class="w-5 h-5 text-gray-400"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="space-y-6">
                <!-- Save Button -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <button @click="saveSettings"
                        class="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center font-semibold shadow-md">
                        <i data-feather="save" class="w-5 h-5 mr-2"></i>
                        Simpan Pengaturan
                    </button>
                </div>

                <!-- Help Card -->
                <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                    <i data-feather="help-circle" class="w-10 h-10 mb-3"></i>
                    <h3 class="text-lg font-semibold mb-2">Butuh Bantuan?</h3>
                    <p class="text-sm text-blue-100 mb-4">Lihat panduan lengkap pengaturan akun</p>
                    <RouterLink :to="{ name: 'app.faq' }"
                        class="inline-flex items-center text-sm font-medium text-white hover:text-blue-100 transition-colors">
                        Buka FAQ
                        <i data-feather="arrow-right" class="w-4 h-4 ml-1"></i>
                    </RouterLink>
                </div>

                <!-- Account Info -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 class="text-sm font-semibold text-gray-800 mb-3">Informasi Akun</h3>
                    <div class="space-y-2 text-sm">
                        <div class="flex justify-between">
                            <span class="text-gray-600">Status</span>
                            <span class="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">Aktif</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Tipe Akun</span>
                            <span class="text-gray-800 font-medium">User</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Bergabung</span>
                            <span class="text-gray-800 font-medium">Jan 2024</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
