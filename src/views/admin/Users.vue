<script setup>
import { ref, onMounted, nextTick, watch, computed } from 'vue'
import { useUserStore } from '@/stores/user'
import feather from 'feather-icons'

const userStore = useUserStore()

const searchQuery = ref('')
const selectedRole = ref('all')
const selectedStatus = ref('all')
const showModal = ref(false)
const isEditMode = ref(false)
const formErrors = ref({})
const togglingUserId = ref(null)

const formData = ref({
    id: null,
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'user',
    status: 'active'
})

const users = computed(() => userStore.users)
const loading = computed(() => userStore.loading)

const loadUsers = async () => {
    try {
        await userStore.fetchUsers({
            search: searchQuery.value,
            role: selectedRole.value,
            status: selectedStatus.value
        })
        await nextTick()
        feather.replace()
    } catch (error) {
        alert(error.response?.data?.message || 'Gagal memuat data pengguna')
    }
}

const openAddModal = () => {
    isEditMode.value = false
    formData.value = {
        id: null,
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'user',
        status: 'active'
    }
    formErrors.value = {}
    showModal.value = true
    setTimeout(() => {
        feather.replace()
    }, 100)
}

const openEditModal = (user) => {
    isEditMode.value = true
    formData.value = {
        id: user.id,
        name: user.name,
        email: user.email,
        password: '',
        password_confirmation: '',
        role: user.role,
        status: user.status
    }
    formErrors.value = {}
    showModal.value = true
    setTimeout(() => {
        feather.replace()
    }, 100)
}

const closeModal = () => {
    showModal.value = false
    formData.value = {
        id: null,
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'user',
        status: 'active'
    }
    formErrors.value = {}
}

const validateForm = () => {
    formErrors.value = {}
    
    if (!formData.value.name) {
        formErrors.value.name = 'Nama wajib diisi'
    }
    
    if (!formData.value.email) {
        formErrors.value.email = 'Email wajib diisi'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
        formErrors.value.email = 'Format email tidak valid'
    }
    
    if (!isEditMode.value && !formData.value.password) {
        formErrors.value.password = 'Password wajib diisi'
    }
    
    if (formData.value.password && formData.value.password.length < 8) {
        formErrors.value.password = 'Password minimal 8 karakter'
    }
    
    if (formData.value.password && formData.value.password !== formData.value.password_confirmation) {
        formErrors.value.password_confirmation = 'Konfirmasi password tidak cocok'
    }
    
    return Object.keys(formErrors.value).length === 0
}

const saveUser = async () => {
    if (!validateForm()) {
        return
    }
    
    try {
        const userData = {
            name: formData.value.name,
            email: formData.value.email,
            role: formData.value.role,
            status: formData.value.status
        }
        
        // Include password and password_confirmation if password is provided
        if (formData.value.password) {
            userData.password = formData.value.password
            userData.password_confirmation = formData.value.password_confirmation
        }
        
        if (isEditMode.value) {
            await userStore.updateUser(formData.value.id, userData)
            alert('Pengguna berhasil diperbarui')
        } else {
            await userStore.createUser(userData)
            alert('Pengguna berhasil ditambahkan')
        }
        
        closeModal()
        await loadUsers()
    } catch (error) {
        if (error.response?.data?.errors) {
            // Handle Laravel validation errors (array format)
            const errors = error.response.data.errors
            Object.keys(errors).forEach(key => {
                formErrors.value[key] = Array.isArray(errors[key]) ? errors[key][0] : errors[key]
            })
        } else {
            alert(error.response?.data?.message || 'Gagal menyimpan pengguna')
        }
    }
}

const deleteUser = async (user) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus pengguna "${user.name}"?`)) {
        return
    }
    
    try {
        await userStore.deleteUser(user.id)
        alert('Pengguna berhasil dihapus')
        await loadUsers()
    } catch (error) {
        alert(error.response?.data?.message || 'Gagal menghapus pengguna')
    }
}

const toggleStatus = async (user) => {
    const newStatus = user.status === 'active' ? 'nonaktif' : 'aktif'
    
    if (!confirm(`Apakah Anda yakin ingin mengubah status pengguna "${user.name}" menjadi ${newStatus}?`)) {
        return
    }
    
    togglingUserId.value = user.id
    
    try {
        await userStore.toggleUserStatus(user.id)
        alert(`Status pengguna berhasil diubah menjadi ${newStatus}`)
        await nextTick()
        feather.replace()
    } catch (error) {
        alert(error.response?.data?.message || 'Gagal mengubah status pengguna')
        // Reload data jika gagal untuk memastikan UI sync dengan database
        await loadUsers()
    } finally {
        togglingUserId.value = null
    }
}

watch([searchQuery, selectedRole, selectedStatus], () => {
    loadUsers()
})

onMounted(async () => {
    await loadUsers()
})
</script>

<template>
    <div>
        <!-- Header -->
        <div class="mb-6">
            <h1 class="text-2xl font-bold text-gray-800">Manajemen Pengguna</h1>
            <p class="text-sm text-gray-500 mt-1">Kelola pengguna dan hak akses sistem</p>
        </div>

        <!-- Filters and Actions -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Cari Pengguna</label>
                    <div class="relative">
                        <i data-feather="search" class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
                        <input v-model="searchQuery" type="text" placeholder="Cari nama atau email..."
                            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
                    <select v-model="selectedRole"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="all">Semua Role</option>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select v-model="selectedStatus"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="all">Semua Status</option>
                        <option value="active">Aktif</option>
                        <option value="inactive">Nonaktif</option>
                    </select>
                </div>
            </div>
            <div class="mt-4 flex justify-end">
                <button @click="openAddModal"
                    class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                    <i data-feather="plus" class="w-5 h-5 mr-2"></i>
                    Tambah Pengguna
                </button>
            </div>
        </div>

        <!-- Users Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <!-- Loading State -->
            <div v-if="loading" class="p-8 text-center">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <p class="mt-2 text-sm text-gray-500">Memuat data...</p>
            </div>

            <div v-else class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pengguna</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Terdaftar</th>
                            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        <tr v-if="users.length === 0">
                            <td colspan="5" class="px-6 py-8 text-center">
                                <i data-feather="users" class="w-10 h-10 text-gray-300 mx-auto mb-2"></i>
                                <p class="text-sm text-gray-400">Tidak ada pengguna ditemukan</p>
                            </td>
                        </tr>
                        <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50 transition-colors">
                            <td class="px-6 py-4">
                                <div class="flex items-center">
                                    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                                        {{ user.name.charAt(0).toUpperCase() }}
                                    </div>
                                    <div class="ml-3">
                                        <p class="text-sm font-medium text-gray-800">{{ user.name }}</p>
                                        <p class="text-xs text-gray-500">{{ user.email }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <span class="px-2 py-1 text-xs font-medium rounded-full" :class="{
                                    'bg-purple-100 text-purple-700': user.role === 'admin',
                                    'bg-blue-100 text-blue-700': user.role === 'user'
                                }">
                                    {{ user.role === 'admin' ? 'Admin' : 'User' }}
                                </span>
                            </td>
                            <td class="px-6 py-4">
                                <button 
                                    @click="toggleStatus(user)" 
                                    :disabled="togglingUserId === user.id"
                                    class="px-2 py-1 text-xs font-medium rounded-full transition-colors relative"
                                    :class="{
                                        'bg-green-100 text-green-700 hover:bg-green-200': user.status === 'active' && togglingUserId !== user.id,
                                        'bg-gray-100 text-gray-700 hover:bg-gray-200': user.status === 'inactive' && togglingUserId !== user.id,
                                        'bg-gray-200 text-gray-500 cursor-not-allowed': togglingUserId === user.id
                                    }">
                                    <span v-if="togglingUserId === user.id" class="inline-block animate-spin mr-1">⏳</span>
                                    {{ user.status === 'active' ? 'Aktif' : 'Nonaktif' }}
                                </button>
                            </td>
                            <td class="px-6 py-4 text-sm text-gray-500">
                                {{ new Date(user.created_at).toLocaleDateString('id-ID') }}
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div class="flex items-center justify-end space-x-2">
                                    <button @click="openEditModal(user)" class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                        <i data-feather="edit-2" class="w-4 h-4"></i>
                                    </button>
                                    <button @click="deleteUser(user)" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                        <i data-feather="trash-2" class="w-4 h-4"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Add/Edit User Modal -->
        <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div class="p-6 border-b border-gray-100">
                    <div class="flex items-center justify-between">
                        <h3 class="text-lg font-semibold text-gray-800">
                            {{ isEditMode ? 'Edit Pengguna' : 'Tambah Pengguna' }}
                        </h3>
                        <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
                            <i data-feather="x" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>

                <form @submit.prevent="saveUser" class="p-6 space-y-4">
                    <!-- Name -->
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap *</label>
                        <input v-model="formData.name" type="text" 
                            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            :class="{ 'border-red-500': formErrors.name }"
                            placeholder="Masukkan nama lengkap">
                        <p v-if="formErrors.name" class="mt-1 text-xs text-red-500">
                            {{ Array.isArray(formErrors.name) ? formErrors.name[0] : formErrors.name }}
                        </p>
                    </div>

                    <!-- Email -->
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                        <input v-model="formData.email" type="email" 
                            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            :class="{ 'border-red-500': formErrors.email }"
                            placeholder="email@example.com">
                        <p v-if="formErrors.email" class="mt-1 text-xs text-red-500">
                            {{ Array.isArray(formErrors.email) ? formErrors.email[0] : formErrors.email }}
                        </p>
                    </div>

                    <!-- Password -->
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Password {{ isEditMode ? '(kosongkan jika tidak diubah)' : '*' }}
                        </label>
                        <input v-model="formData.password" type="password" 
                            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            :class="{ 'border-red-500': formErrors.password }"
                            placeholder="Minimal 8 karakter">
                        <p v-if="formErrors.password" class="mt-1 text-xs text-red-500">
                            {{ Array.isArray(formErrors.password) ? formErrors.password[0] : formErrors.password }}
                        </p>
                    </div>

                    <!-- Password Confirmation -->
                    <div v-if="formData.password">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Konfirmasi Password *</label>
                        <input v-model="formData.password_confirmation" type="password" 
                            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            :class="{ 'border-red-500': formErrors.password_confirmation }"
                            placeholder="Ulangi password">
                        <p v-if="formErrors.password_confirmation" class="mt-1 text-xs text-red-500">
                            {{ Array.isArray(formErrors.password_confirmation) ? formErrors.password_confirmation[0] : formErrors.password_confirmation }}
                        </p>
                    </div>

                    <!-- Role -->
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Role *</label>
                        <select v-model="formData.role" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <!-- Status -->
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                        <select v-model="formData.status" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="active">Aktif</option>
                            <option value="inactive">Nonaktif</option>
                        </select>
                    </div>

                    <!-- Actions -->
                    <div class="flex justify-end space-x-3 pt-4">
                        <button type="button" @click="closeModal"
                            class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                            Batal
                        </button>
                        <button type="submit"
                            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            {{ isEditMode ? 'Perbarui' : 'Simpan' }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
