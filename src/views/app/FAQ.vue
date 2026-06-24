<script setup>
import { ref, onMounted, nextTick } from 'vue'
import feather from 'feather-icons'

const searchQuery = ref('')
const selectedCategory = ref('all')

const categories = [
    { id: 'all', name: 'Semua Kategori', icon: 'grid' },
    { id: 'account', name: 'Akun & Login', icon: 'user' },
    { id: 'ticket', name: 'Tiket Support', icon: 'tag' },
    { id: 'billing', name: 'Billing & Pembayaran', icon: 'credit-card' },
    { id: 'technical', name: 'Teknis', icon: 'settings' },
]

const faqs = ref([
    {
        id: 1,
        category: 'account',
        question: 'Bagaimana cara membuat akun baru?',
        answer: 'Untuk membuat akun baru, klik tombol "Daftar" di halaman login. Isi formulir pendaftaran dengan nama lengkap, email, dan password. Setelah itu, Anda akan menerima email verifikasi. Klik link verifikasi di email tersebut untuk mengaktifkan akun Anda.',
        open: false
    },
    {
        id: 2,
        category: 'account',
        question: 'Lupa password, bagaimana cara reset?',
        answer: 'Klik link "Lupa Password" di halaman login. Masukkan email yang terdaftar, dan kami akan mengirimkan link reset password ke email Anda. Klik link tersebut dan buat password baru.',
        open: false
    },
    {
        id: 3,
        category: 'ticket',
        question: 'Bagaimana cara membuat tiket support?',
        answer: 'Login ke akun Anda, kemudian klik tombol "Buat Tiket Baru" di dashboard. Isi formulir dengan judul, deskripsi masalah, kategori, dan prioritas. Anda juga bisa melampirkan file jika diperlukan. Setelah selesai, klik "Kirim Tiket".',
        open: false
    },
    {
        id: 4,
        category: 'ticket',
        question: 'Berapa lama waktu respon tiket support?',
        answer: 'Waktu respon tergantung pada prioritas tiket:\n- Urgent: 1-2 jam\n- High: 4-6 jam\n- Medium: 12-24 jam\n- Low: 24-48 jam\n\nTim support kami bekerja 24/7 untuk memastikan tiket Anda ditangani dengan cepat.',
        open: false
    },
    {
        id: 5,
        category: 'ticket',
        question: 'Bagaimana cara melacak status tiket saya?',
        answer: 'Anda bisa melihat status tiket di halaman Dashboard atau Riwayat Tiket. Status tiket meliputi: Open (baru dibuat), In Progress (sedang ditangani), Resolved (selesai), dan Rejected (ditolak). Anda juga akan menerima notifikasi email setiap ada update pada tiket Anda.',
        open: false
    },
    {
        id: 6,
        category: 'billing',
        question: 'Metode pembayaran apa saja yang tersedia?',
        answer: 'Kami menerima berbagai metode pembayaran:\n- Transfer Bank (BCA, Mandiri, BNI, BRI)\n- E-wallet (GoPay, OVO, Dana, LinkAja)\n- Kartu Kredit/Debit (Visa, Mastercard)\n- Virtual Account\n\nSemua transaksi diproses dengan aman dan terenkripsi.',
        open: false
    },
    {
        id: 7,
        category: 'billing',
        question: 'Bagaimana cara melihat riwayat pembayaran?',
        answer: 'Login ke akun Anda, masuk ke menu Profil > Billing. Di sana Anda bisa melihat semua riwayat transaksi, invoice, dan status pembayaran. Anda juga bisa download invoice dalam format PDF.',
        open: false
    },
    {
        id: 8,
        category: 'technical',
        question: 'Aplikasi tidak bisa diakses, apa yang harus dilakukan?',
        answer: 'Jika aplikasi tidak bisa diakses, coba langkah berikut:\n1. Refresh halaman browser (Ctrl+F5)\n2. Clear cache dan cookies browser\n3. Coba browser lain\n4. Periksa koneksi internet Anda\n5. Cek status server di status.ticktrack.com\n\nJika masih bermasalah, buat tiket support dengan prioritas Urgent.',
        open: false
    },
    {
        id: 9,
        category: 'technical',
        question: 'Apakah ada aplikasi mobile?',
        answer: 'Saat ini kami belum memiliki aplikasi mobile native. Namun, website kami sudah responsive dan bisa diakses dengan baik melalui browser mobile. Aplikasi mobile sedang dalam tahap pengembangan dan akan segera diluncurkan.',
        open: false
    },
    {
        id: 10,
        category: 'account',
        question: 'Bagaimana cara mengubah informasi profil?',
        answer: 'Login ke akun Anda, klik menu Profil di pojok kanan atas. Di halaman profil, klik tombol "Edit Profil". Anda bisa mengubah nama, email, nomor telepon, dan foto profil. Jangan lupa klik "Simpan" setelah selesai.',
        open: false
    },
])

const filteredFaqs = ref([])

const filterFaqs = () => {
    filteredFaqs.value = faqs.value.filter(faq => {
        const matchCategory = selectedCategory.value === 'all' || faq.category === selectedCategory.value
        const matchSearch = faq.question.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.value.toLowerCase())
        return matchCategory && matchSearch
    })
}

const toggleFaq = (faqId) => {
    const faq = faqs.value.find(f => f.id === faqId)
    if (faq) {
        faq.open = !faq.open
    }
    nextTick(() => feather.replace())
}

onMounted(async () => {
    filterFaqs()
    await nextTick()
    feather.replace()
})
</script>

<template>
    <div>
        <!-- Header -->
        <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <i data-feather="help-circle" class="w-8 h-8 text-white"></i>
            </div>
            <h1 class="text-3xl font-bold text-gray-800 mb-2">Pusat Bantuan</h1>
            <p class="text-gray-500">Temukan jawaban untuk pertanyaan yang sering diajukan</p>
        </div>

        <!-- Search -->
        <div class="max-w-2xl mx-auto mb-8">
            <div class="relative">
                <i data-feather="search" class="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2"></i>
                <input v-model="searchQuery" @input="filterFaqs" type="text" placeholder="Cari pertanyaan..."
                    class="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm">
            </div>
        </div>

        <!-- Categories -->
        <div class="flex flex-wrap justify-center gap-3 mb-8">
            <button v-for="category in categories" :key="category.id"
                @click="selectedCategory = category.id; filterFaqs()"
                :class="[
                    'px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2',
                    selectedCategory === category.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                ]">
                <i :data-feather="category.icon" class="w-4 h-4"></i>
                <span>{{ category.name }}</span>
            </button>
        </div>

        <!-- FAQs -->
        <div class="max-w-4xl mx-auto">
            <div v-if="filteredFaqs.length === 0" class="text-center py-12">
                <i data-feather="inbox" class="w-16 h-16 text-gray-300 mx-auto mb-4"></i>
                <p class="text-gray-500">Tidak ada pertanyaan ditemukan</p>
            </div>
            <div v-else class="space-y-4">
                <div v-for="faq in filteredFaqs" :key="faq.id"
                    class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
                    <button @click="toggleFaq(faq.id)"
                        class="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors">
                        <div class="flex items-start space-x-3 flex-1">
                            <div class="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                <i data-feather="help-circle" class="w-4 h-4 text-blue-600"></i>
                            </div>
                            <h3 class="text-base font-semibold text-gray-800 flex-1">{{ faq.question }}</h3>
                        </div>
                        <i :data-feather="faq.open ? 'chevron-up' : 'chevron-down'"
                            class="w-5 h-5 text-gray-400 flex-shrink-0 ml-4"></i>
                    </button>
                    <div v-show="faq.open" class="px-6 pb-4">
                        <div class="pl-11 text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                            {{ faq.answer }}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Contact Support -->
        <div class="max-w-4xl mx-auto mt-12">
            <div class="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-8 text-center text-white shadow-lg">
                <i data-feather="message-circle" class="w-12 h-12 mx-auto mb-4"></i>
                <h3 class="text-xl font-bold mb-2">Tidak menemukan jawaban?</h3>
                <p class="text-blue-100 mb-6">Tim support kami siap membantu Anda 24/7</p>
                <RouterLink :to="{ name: 'app.ticket.create' }"
                    class="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-md">
                    <i data-feather="plus" class="w-5 h-5 mr-2"></i>
                    Buat Tiket Support
                </RouterLink>
            </div>
        </div>
    </div>
</template>
