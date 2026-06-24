<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import feather from 'feather-icons'

const authStore = useAuthStore()
const { user } = storeToRefs(authStore)

const isEditing = ref(false)
const isSaving = ref(false)
const successMessage = ref('')

const form = ref({
    name: '',
    email: '',
    current_password: '',
    new_password: '',
    new_password_confirmation: '',
})

const renderIcons = async () => {
    await nextTick()
    feather.replace()
}

onMounted(async () => {
    if (user.value) {
        form.value.name = user.value.name
        form.value.email = user.value.email
    }
    await renderIcons()
})

const toggleEdit = () => {
    isEditing.value = !isEditing.value
    if (!isEditing.value) {
        form.value.name = user.value.name
        form.value.email = user.value.email
        form.value.current_password = ''
        form.value.new_password = ''
        form.value.new_password_confirmation = ''
    }
}

const saveProfile = async () => {
    isSaving.value = true
    successMessage.value = ''
    
    setTimeout(() => {
        successMessage.value = 'Profil berhasil diperbarui!'
        isEditing.value = false
        isSaving.value = false
        
        setTimeout(() => {
            successMessage.value = ''
        }, 3000)
    }, 1000)
}
</script>

<template>
    <div class="space-y-6">
        <div class="flex items-center justify-between">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">Profil Saya</h1>
                <p class="text-sm text-gray-500 mt-1">Kelola informasi profil dan keamanan akun Anda</p>
            </div>
        </div>

        <div v-if="successMessage" class="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-xl relative flex items-center justify-between shadow-sm">
            <div class="flex items-center">
                <i data-feather="check-circle" class="w-5 h-5 mr-3 text-green-600"></i>
                <span class="font-medium">{{ successMessage }}</span>
            </div>
            <button @click="successMessage = ''" class="flex items-center justify-center hover:bg-green-100 rounded-lg p-1 transition-colors">
                <i data-feather="x" class="w-5 h-5 text-green-600"></i>
            </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-1">
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div class="text-center">
                        <div class="relative inline-block">
                            <img :src="`https://ui-avatars.com/api/?name=${user?.name}&background=0D8ABC&color=fff&bold=true&size=128`"
                                alt="Profile" class="w-32 h-32 rounded-2xl shadow-lg mx-auto">
                            <button class="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center">
                                <i data-feather="camera" class="w-5 h-5"></i>
                            </button>
                        </div>
                        <h3 class="mt-4 text-xl font-bold text-gray-900">{{ user?.name }}</h3>
                        <p class="text-sm text-gray-500">{{ user?.email }}</p>
                        <div class="mt-4 inline-flex items-center px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium">
                            <i data-feather="shield" class="w-4 h-4 mr-2"></i>
                            {{ user?.role === 'admin' ? 'Administrator' : 'User' }}
                        </div>
                    </div>
                    <div class="mt-6 pt-6 border-t border-gray-100 space-y-3">
                        <div class="flex items-center text-sm text-gray-600">
                            <i data-feather="mail" class="w-4 h-4 mr-3 text-gray-400"></i>
                            <span>{{ user?.email }}</span>
                        </div>
                        <div class="flex items-center text-sm text-gray-600">
                            <i data-feather="calendar" class="w-4 h-4 mr-3 text-gray-400"></i>
                            <span>Bergabung sejak 2024</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-2 space-y-6">
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h2 class="text-lg font-semibold text-gray-900">Informasi Pribadi</h2>
                        <button @click="toggleEdit" v-if="!isEditing"
                            class="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                            <i data-feather="edit-2" class="w-4 h-4 mr-2"></i>
                            Edit Profil
                        </button>
                    </div>

                    <form @submit.prevent="saveProfile" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                            <input type="text" v-model="form.name" :disabled="!isEditing"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all disabled:bg-gray-50 disabled:text-gray-500">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input type="email" v-model="form.email" :disabled="!isEditing"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all disabled:bg-gray-50 disabled:text-gray-500">
                        </div>

                        <div v-if="isEditing" class="pt-4 border-t border-gray-100">
                            <h3 class="text-sm font-semibold text-gray-900 mb-4">Ubah Password (Opsional)</h3>
                            
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Password Saat Ini</label>
                                    <input type="password" v-model="form.current_password"
                                        class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all">
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Password Baru</label>
                                    <input type="password" v-model="form.new_password"
                                        class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all">
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Konfirmasi Password Baru</label>
                                    <input type="password" v-model="form.new_password_confirmation"
                                        class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all">
                                </div>
                            </div>
                        </div>

                        <div v-if="isEditing" class="flex items-center space-x-3 pt-4">
                            <button type="submit" :disabled="isSaving"
                                class="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                                <i data-feather="save" class="w-4 h-4 mr-2"></i>
                                {{ isSaving ? 'Menyimpan...' : 'Simpan Perubahan' }}
                            </button>
                            <button type="button" @click="toggleEdit" :disabled="isSaving"
                                class="inline-flex items-center px-6 py-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                                Batal
                            </button>
                        </div>
                    </form>
                </div>

                <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h2 class="text-lg font-semibold text-gray-900 mb-4">Aktivitas Akun</h2>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between py-3 border-b border-gray-100">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                                    <i data-feather="inbox" class="w-5 h-5 text-blue-600"></i>
                                </div>
                                <div>
                                    <p class="text-sm font-medium text-gray-900">Total Tiket</p>
                                    <p class="text-xs text-gray-500">Tiket yang Anda buat</p>
                                </div>
                            </div>
                            <span class="text-2xl font-bold text-gray-900">0</span>
                        </div>
                        <div class="flex items-center justify-between py-3 border-b border-gray-100">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                                    <i data-feather="check-circle" class="w-5 h-5 text-green-600"></i>
                                </div>
                                <div>
                                    <p class="text-sm font-medium text-gray-900">Tiket Selesai</p>
                                    <p class="text-xs text-gray-500">Tiket yang sudah resolved</p>
                                </div>
                            </div>
                            <span class="text-2xl font-bold text-gray-900">0</span>
                        </div>
                        <div class="flex items-center justify-between py-3">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                                    <i data-feather="clock" class="w-5 h-5 text-yellow-600"></i>
                                </div>
                                <div>
                                    <p class="text-sm font-medium text-gray-900">Tiket Pending</p>
                                    <p class="text-xs text-gray-500">Menunggu respon</p>
                                </div>
                            </div>
                            <span class="text-2xl font-bold text-gray-900">0</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
