<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useTicketStore } from '@/stores/ticket'
import { storeToRefs } from 'pinia'
import feather from 'feather-icons'
import { DateTime } from 'luxon'
import { useRoute } from 'vue-router'

const route = useRoute()
const ticketStore = useTicketStore()
const { success, error, loading } = storeToRefs(ticketStore)
const { fetchTicket, createTicketReply } = ticketStore

const ticket = ref({})
const form = ref({
    status: '',
    content: '',
})

const capitalize = (str) => {
    if (!str) return ''
    return str.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

const renderIcons = async () => {
    await nextTick()
    feather.replace()
}

const fetchTicketDetail = async () => {
    const response = await fetchTicket(route.params.code)
    if (response) {
        ticket.value = response
        form.value.status = response.status
    }
    await renderIcons()
}

const handleSubmit = async () => {
    await createTicketReply(route.params.code, form.value)
    await fetchTicketDetail()
}

onMounted(async () => {
    await fetchTicketDetail()
})
</script>

<template>
    <div class="p-6 space-y-6">
        <!-- Back -->
        <div>
            <RouterLink :to="{ name: 'admin.ticket' }"
                class="inline-flex items-center text-sm text-gray-600 hover:text-gray-800">
                <i data-feather="arrow-left" class="w-4 h-4 mr-2"></i>
                Kembali ke Daftar Tiket
            </RouterLink>
        </div>

        <!-- Loading -->
        <div v-if="loading && !ticket.code" class="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <svg class="animate-spin h-8 w-8 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
            <p class="text-sm text-gray-500 mt-3">Memuat detail tiket...</p>
        </div>

        <template v-else>
            <!-- Success Alert -->
            <div v-if="success" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <i data-feather="check-circle" class="w-5 h-5"></i>
                    <span>{{ success }}</span>
                </div>
                <button @click="ticketStore.success = null">
                    <i data-feather="x" class="w-4 h-4"></i>
                </button>
            </div>

            <!-- Ticket Info -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-100">
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 class="text-xl font-semibold text-gray-800">{{ ticket.title }}</h3>
                            <div class="mt-3 flex items-center flex-wrap gap-3">
                                <span class="px-3 py-1 text-sm rounded-lg" :class="{
                                    'text-blue-700 bg-blue-100': ticket.status === 'open',
                                    'text-yellow-700 bg-yellow-100': ticket.status === 'in_progress',
                                    'text-green-700 bg-green-100': ticket.status === 'resolved',
                                    'text-red-700 bg-red-100': ticket.status === 'rejected',
                                }">
                                    {{ capitalize(ticket.status) }}
                                </span>
                                <span class="px-3 py-1 text-sm rounded-lg" :class="{
                                    'text-red-700 bg-red-100': ticket.priority === 'high',
                                    'text-yellow-700 bg-yellow-100': ticket.priority === 'medium',
                                    'text-green-700 bg-green-100': ticket.priority === 'low',
                                }">
                                    {{ capitalize(ticket.priority) }}
                                </span>
                                <span class="text-sm text-gray-500">Dilaporkan oleh <strong>{{ ticket.user?.name }}</strong></span>
                            </div>
                            <p class="mt-4 text-sm text-gray-600">{{ ticket.description }}</p>
                        </div>
                        <div class="flex items-start justify-end space-x-3">
                            <button class="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                                <i data-feather="download" class="w-4 h-4 inline-block mr-2"></i>
                                Lampiran
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Discussion Thread -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-100">
                <!-- Replies -->
                <template v-if="ticket.ticket_replies?.length > 0">
                    <div v-for="reply in ticket.ticket_replies" :key="reply.id" class="p-6 border-b border-gray-100">
                        <div class="flex items-start space-x-4">
                            <img :src="`https://ui-avatars.com/api/?name=${reply.user?.name}&background=0D8ABC&color=fff`"
                                :alt="reply.user?.name" class="w-10 h-10 rounded-full shrink-0">
                            <div class="flex-1">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <h4 class="text-sm font-medium text-gray-800">{{ reply.user?.name }}</h4>
                                        <p class="text-xs text-gray-500">
                                            {{ DateTime.fromISO(reply.created_at).setLocale('id').toFormat('dd MMMM yyyy, HH:mm') }}
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-3 text-sm text-gray-800 bg-gray-50 rounded-lg p-3">
                                    <p>{{ reply.content }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
                <div v-else class="p-8 text-center">
                    <i data-feather="message-circle" class="w-10 h-10 text-gray-300 mx-auto mb-3"></i>
                    <p class="text-sm text-gray-500">Belum ada tanggapan</p>
                </div>

                <!-- Reply Form -->
                <div class="p-6 border-t border-gray-100">
                    <h4 class="text-sm font-medium text-gray-800 mb-4">Tambah Jawaban</h4>
                    <form @submit.prevent="handleSubmit" class="space-y-4">
                        <div class="grid grid-cols-1 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Status Tiket</label>
                                <select v-model="form.status"
                                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                                    <option value="open">Open</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="resolved">Resolved</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                            </div>
                        </div>
                        <textarea v-model="form.content"
                            class="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            rows="4" placeholder="Tulis jawaban Anda di sini..." required></textarea>
                        <p v-if="error?.content" class="text-xs text-red-500">{{ error?.content?.join(', ') }}</p>
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-4">
                                <button type="button"
                                    class="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                                    <i data-feather="paperclip" class="w-4 h-4 inline-block mr-2"></i>
                                    Lampiran
                                </button>
                            </div>
                            <button type="submit" :disabled="loading"
                                class="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors">
                                <svg v-if="loading" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                                </svg>
                                <i v-else data-feather="send" class="w-4 h-4"></i>
                                {{ loading ? 'Mengirim...' : 'Kirim Jawaban' }}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </template>
    </div>
</template>