<script setup>
import { ref, onMounted, nextTick } from 'vue'
import feather from 'feather-icons'

const categories = ref([
    { id: 1, name: 'Teknis', description: 'Masalah teknis dan troubleshooting', color: '#3B82F6', ticketCount: 45, active: true },
    { id: 2, name: 'Billing', description: 'Pertanyaan seputar pembayaran dan tagihan', color: '#F59E0B', ticketCount: 28, active: true },
    { id: 3, name: 'Akun', description: 'Masalah akun dan autentikasi', color: '#10B981', ticketCount: 32, active: true },
    { id: 4, name: 'Fitur', description: 'Permintaan fitur baru', color: '#8B5CF6', ticketCount: 18, active: true },
    { id: 5, name: 'Bug', description: 'Laporan bug dan error', color: '#EF4444', ticketCount: 25, active: true },
    { id: 6, name: 'Lainnya', description: 'Kategori umum lainnya', color: '#6B7280', ticketCount: 8, active: false },
])

const showAddModal = ref(false)
const editingCategory = ref(null)
const formData = ref({
    name: '',
    description: '',
    color: '#3B82F6'
})

const openAddModal = () => {
    editingCategory.value = null
    formData.value = { name: '', description: '', color: '#3B82F6' }
    showAddModal.value = true
}

const openEditModal = (category) => {
    editingCategory.value = category
    formData.value = { ...category }
    showAddModal.value = true
}

const saveCategory = () => {
    if (editingCategory.value) {
        Object.assign(editingCategory.value, formData.value)
    } else {
        categories.value.push({
            id: Date.now(),
            ...formData.value,
            ticketCount: 0,
            active: true
        })
    }
    showAddModal.value = false
}

const deleteCategory = (categoryId) => {
    if (confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
        categories.value = categories.value.filter(c => c.id !== categoryId)
    }
}

const toggleActive = (category) => {
    category.active = !category.active
}

onMounted(async () => {
    await nextTick()
    feather.replace()
})
</script>

<template>
    <div>
        <!-- Header -->
        <div class="mb-6 flex items-center justify-between">
            <div>
                <h1 class="text-2xl font-bold text-gray-800">Kategori Tiket</h1>
                <p class="text-sm text-gray-500 mt-1">Kelola kategori untuk mengorganisir tiket</p>
            </div>
            <button @click="openAddModal"
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                <i data-feather="plus" class="w-5 h-5 mr-2"></i>
                Tambah Kategori
            </button>
        </div>

        <!-- Categories Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="category in categories" :key="category.id"
                class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center">
                        <div class="w-12 h-12 rounded-lg flex items-center justify-center"
                            :style="{ backgroundColor: category.color + '20' }">
                            <i data-feather="folder" class="w-6 h-6" :style="{ color: category.color }"></i>
                        </div>
                        <div class="ml-3">
                            <h3 class="text-lg font-semibold text-gray-800">{{ category.name }}</h3>
                            <p class="text-xs text-gray-500">{{ category.ticketCount }} tiket</p>
                        </div>
                    </div>
                    <button @click="toggleActive(category)" class="px-2 py-1 text-xs font-medium rounded-full" :class="{
                        'bg-green-100 text-green-700': category.active,
                        'bg-gray-100 text-gray-700': !category.active
                    }">
                        {{ category.active ? 'Aktif' : 'Nonaktif' }}
                    </button>
                </div>

                <p class="text-sm text-gray-600 mb-4">{{ category.description }}</p>

                <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div class="w-8 h-8 rounded-lg" :style="{ backgroundColor: category.color }"></div>
                    <div class="flex items-center space-x-2">
                        <button @click="openEditModal(category)"
                            class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <i data-feather="edit-2" class="w-4 h-4"></i>
                        </button>
                        <button @click="deleteCategory(category.id)"
                            class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <i data-feather="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Add/Edit Modal -->
        <div v-if="showAddModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold text-gray-800">
                        {{ editingCategory ? 'Edit Kategori' : 'Tambah Kategori' }}
                    </h3>
                    <button @click="showAddModal = false" class="text-gray-400 hover:text-gray-600">
                        <i data-feather="x" class="w-5 h-5"></i>
                    </button>
                </div>

                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nama Kategori</label>
                        <input v-model="formData.name" type="text" placeholder="Masukkan nama kategori"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
                        <textarea v-model="formData.description" rows="3" placeholder="Masukkan deskripsi kategori"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Warna</label>
                        <div class="flex items-center space-x-2">
                            <input v-model="formData.color" type="color"
                                class="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer">
                            <input v-model="formData.color" type="text"
                                class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                    </div>
                </div>

                <div class="flex items-center justify-end space-x-3 mt-6">
                    <button @click="showAddModal = false"
                        class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                        Batal
                    </button>
                    <button @click="saveCategory"
                        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        {{ editingCategory ? 'Simpan' : 'Tambah' }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
