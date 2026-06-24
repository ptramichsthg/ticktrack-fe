<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useTicketStore } from '@/stores/ticket'
import { useCategoryStore } from '@/stores/category'
import { storeToRefs } from 'pinia'
import feather from 'feather-icons'

const ticketStore = useTicketStore()
const categoryStore = useCategoryStore()
const { loading, error } = storeToRefs(ticketStore)
const { categories } = storeToRefs(categoryStore)

const form = ref({
    title: '',
    description: '',
    priority: 'medium',
    category_id: '',
})

const handleSubmit = async () => {
    await ticketStore.createTicket(form.value)
}

onMounted(async () => {
    await categoryStore.fetchCategories()
    await nextTick()
    feather.replace()
})
</script>

<template>
    <div class="mb-6">
        <RouterLink :to="{ name: 'app.dashboard' }"
            class="inline-flex items-center text-sm text-gray-600 hover:text-gray-800">
            <i data-feather="arrow-left" class="w-4 h-4 mr-2"></i>
            Kembali ke Daftar Tiket
        </RouterLink>
    </div>

    <!-- Create Ticket Form -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100">
        <div class="p-6 border-b border-gray-100">
            <h1 class="text-2xl font-bold text-gray-800">Buat Tiket Baru</h1>
            <p class="text-sm text-gray-500 mt-1">Isi form di bawah ini untuk membuat tiket baru</p>
        </div>

        <!-- Global Error -->
        <div v-if="error && typeof error === 'string'"
            class="mx-6 mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
            <i data-feather="alert-circle" class="w-4 h-4 shrink-0"></i>
            <span>{{ error }}</span>
        </div>

        <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
            <!-- Judul Tiket -->
            <div>
                <label for="title" class="block text-sm font-medium text-gray-700 mb-2">Judul Tiket</label>
                <input type="text" id="title" v-model="form.title" placeholder="Contoh: Gangguan Jaringan WiFi"
                    required
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    :class="{ 'border-red-400': error?.title }">
                <div v-if="error?.title" class="flex items-center mt-2">
                    <p class="text-xs text-red-500">{{ error.title[0] }}</p>
                </div>
            </div>

            <!-- Deskripsi -->
            <div>
                <label for="description" class="block text-sm font-medium text-gray-700 mb-2">Deskripsi Masalah</label>
                <textarea id="description" v-model="form.description" rows="6" required
                    placeholder="Jelaskan masalah Anda secara detail. Sertakan informasi seperti:&#10;- Kapan masalah mulai terjadi&#10;- Apa yang sudah Anda coba&#10;- Dampak masalah terhadap pekerjaan"
                    class="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    :class="{ 'border-red-400': error?.description }"></textarea>
                <div v-if="error?.description" class="flex items-center mt-2">
                    <p class="text-xs text-red-500">{{ error.description[0] }}</p>
                </div>
            </div>

            <!-- Kategori -->
            <div>
                <label for="category" class="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                <select id="category" v-model="form.category_id" required
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    :class="{ 'border-red-400': error?.category_id }">
                    <option value="" disabled>Pilih kategori</option>
                    <option v-for="category in categories" :key="category.id" :value="category.id">
                        {{ category.name }}
                    </option>
                </select>
                <div v-if="error?.category_id" class="flex items-center mt-2">
                    <p class="text-xs text-red-500">{{ error.category_id[0] }}</p>
                </div>
            </div>

            <!-- Prioritas -->
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Prioritas</label>
                <div class="grid grid-cols-3 gap-4">
                    <label class="relative flex cursor-pointer rounded-lg border transition-colors"
                        :class="[form.priority === 'low' ? 'border-green-300 bg-green-50' : 'border-gray-200 hover:border-gray-300']">
                        <input type="radio" v-model="form.priority" value="low" class="sr-only">
                        <div class="flex w-full items-center justify-between p-4">
                            <div class="flex items-center">
                                <div class="text-sm">
                                    <p class="font-medium text-gray-900">Rendah</p>
                                    <p class="text-gray-500">Tidak mendesak</p>
                                </div>
                            </div>
                            <div class="shrink-0 text-green-600" v-show="form.priority === 'low'">
                                <i data-feather="check-circle" class="w-6 h-6"></i>
                            </div>
                        </div>
                    </label>
                    <label class="relative flex cursor-pointer rounded-lg border transition-colors"
                        :class="[form.priority === 'medium' ? 'border-yellow-300 bg-yellow-50' : 'border-gray-200 hover:border-gray-300']">
                        <input type="radio" v-model="form.priority" value="medium" class="sr-only">
                        <div class="flex w-full items-center justify-between p-4">
                            <div class="flex items-center">
                                <div class="text-sm">
                                    <p class="font-medium text-gray-900">Sedang</p>
                                    <p class="text-gray-500">Normal</p>
                                </div>
                            </div>
                            <div class="shrink-0 text-yellow-600" v-show="form.priority === 'medium'">
                                <i data-feather="check-circle" class="w-6 h-6"></i>
                            </div>
                        </div>
                    </label>
                    <label class="relative flex cursor-pointer rounded-lg border transition-colors"
                        :class="[form.priority === 'high' ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300']">
                        <input type="radio" v-model="form.priority" value="high" class="sr-only">
                        <div class="flex w-full items-center justify-between p-4">
                            <div class="flex items-center">
                                <div class="text-sm">
                                    <p class="font-medium text-gray-900">Tinggi</p>
                                    <p class="text-gray-500">Mendesak</p>
                                </div>
                            </div>
                            <div class="shrink-0 text-red-600" v-show="form.priority === 'high'">
                                <i data-feather="check-circle" class="w-6 h-6"></i>
                            </div>
                        </div>
                    </label>
                </div>
                <div v-if="error?.priority" class="flex items-center mt-2">
                    <p class="text-xs text-red-500">{{ error.priority[0] }}</p>
                </div>
            </div>

            <!-- Submit Button -->
            <div class="flex justify-end space-x-4">
                <RouterLink :to="{ name: 'app.dashboard' }"
                    class="px-6 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                    Batal
                </RouterLink>
                <button type="submit" :disabled="loading"
                    class="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors">
                    <svg v-if="loading" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    <i v-else data-feather="send" class="w-4 h-4"></i>
                    {{ loading ? 'Mengirim...' : 'Kirim Tiket' }}
                </button>
            </div>
        </form>
    </div>
</template>