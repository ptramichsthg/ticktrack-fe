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
    content: '',
})

const renderIcons = async () => {
    await nextTick()
    feather.replace()
}

const fetchTicketDetail = async () => {
    const response = await fetchTicket(route.params.code)
    if (response) {
        ticket.value = response
    }
    await renderIcons()
}

const handleSubmit = async () => {
    const reply = await createTicketReply(route.params.code, form.value)
    if (reply) {
        form.value.content = ''
        await fetchTicketDetail()
    }
}

onMounted(async () => {
    await fetchTicketDetail()
})

const statusClass = (status) => {
    const map = {
        open: 'text-blue-700 bg-blue-100',
        in_progress: 'text-yellow-700 bg-yellow-100',
        resolved: 'text-green-700 bg-green-100',
        rejected: 'text-red-700 bg-red-100',
    }
    return map[status] || 'text-gray-700 bg-gray-100'
}

const statusLabel = (status) => {
    const map = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved', rejected: 'Rejected' }
    return map[status] || status
}

const priorityClass = (priority) => {
    const map = {
        low: 'text-green-700 bg-green-100',
        medium: 'text-yellow-700 bg-yellow-100',
        high: 'text-red-700 bg-red-100',
    }
    return map[priority] || 'text-gray-700 bg-gray-100'
}

const priorityLabel = (priority) => {
    const map = { low: 'Rendah', medium: 'Sedang', high: 'Tinggi' }
    return map[priority] || priority
}
</script>

<template>
    <!-- Back Button -->
    <div class="mb-6">
        <RouterLink :to="{ name: 'app.dashboard' }"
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
        <div v-if="success" class="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center justify-between">
            <div class="flex items-center">
                <i data-feather="check-circle" class="w-5 h-5 mr-2"></i>
                <span>{{ success }}</span>
            </div>
            <button @click="ticketStore.success = null">
                <i data-feather="x" class="w-4 h-4 text-green-600"></i>
            </button>
        </div>

        <!-- Ticket Info -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
            <div class="p-6">
                <div class="flex items-start justify-between">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">{{ ticket.title }}</h1>
                        <div class="mt-2 flex items-center flex-wrap gap-3">
                            <span :class="['px-3 py-1 text-sm font-medium rounded-full', statusClass(ticket.status)]">
                                {{ statusLabel(ticket.status) }}
                            </span>
                            <span :class="['px-3 py-1 text-sm font-medium rounded-full', priorityClass(ticket.priority)]">
                                {{ priorityLabel(ticket.priority) }}
                            </span>
                            <span class="text-sm text-gray-500">#{{ ticket.code }}</span>
                            <span class="text-sm text-gray-500">
                                Dibuat pada {{ ticket.created_at ? DateTime.fromISO(ticket.created_at).setLocale('id').toFormat('dd MMMM yyyy, HH:mm') : '-' }}
                            </span>
                        </div>
                        <p class="mt-4 text-sm text-gray-600">{{ ticket.description }}</p>
                    </div>
                    <button class="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 whitespace-nowrap ml-4">
                        <i data-feather="download" class="w-4 h-4 inline-block mr-2"></i>
                        Lampiran
                    </button>
                </div>
            </div>
        </div>

        <!-- Discussion Thread -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100">
            <!-- Empty replies -->
            <div v-if="!ticket.ticket_replies || ticket.ticket_replies.length === 0" class="p-8 text-center">
                <i data-feather="message-circle" class="w-10 h-10 text-gray-300 mx-auto mb-3"></i>
                <p class="text-sm text-gray-500">Belum ada balasan. Mulai percakapan.</p>
            </div>

            <!-- Replies -->
            <div v-else>
                <div class="p-6 border-b border-gray-100" v-for="reply in ticket.ticket_replies" :key="reply.id">
                    <div class="flex items-start space-x-4">
                        <img :src="`https://ui-avatars.com/api/?name=${reply.user?.name}&background=0D8ABC&color=fff`"
                            alt="User" class="w-10 h-10 rounded-full shrink-0">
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
            </div>

            <!-- Reply Form -->
            <div class="p-6 border-t border-gray-100">
                <h4 class="text-sm font-medium text-gray-800 mb-4">Tambah Balasan</h4>
                <form @submit.prevent="handleSubmit" class="space-y-4">
                    <div class="group">
                        <textarea v-model="form.content"
                            class="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            :class="{ 'border-red-500 ring-red-500': error?.content }" rows="4"
                            placeholder="Tulis balasan Anda di sini..." minlength="10"></textarea>
                        <p class="mt-1 text-xs text-red-500" v-if="error?.content">
                            {{ error?.content?.join(', ') }}
                        </p>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-4">
                            <button type="button"
                                class="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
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
                            {{ loading ? 'Mengirim...' : 'Kirim Balasan' }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </template>
</template>