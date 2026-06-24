<script setup>
import { onMounted, onUnmounted, nextTick, ref } from 'vue'
import { useRouter } from 'vue-router'
import feather from 'feather-icons'

const router = useRouter()
const mobileMenuOpen = ref(false)
const navbarScrolled = ref(false)

const goToLogin = () => router.push({ name: 'login' })
const goToRegister = () => router.push({ name: 'register' })

const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
    mobileMenuOpen.value = false
}

const handleScroll = () => {
    navbarScrolled.value = window.scrollY > 50
    if (!navbarScrolled.value) {
        mobileMenuOpen.value = false
    }
}

const scrollToSection = (e, sectionId) => {
    e.preventDefault()
    closeMobileMenu()
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' })
}

const features = [
    { icon: 'tag', title: 'Manajemen Tiket Pintar', desc: 'Buat, kategorikan, dan prioritaskan tiket secara instan. Sistem kode unik otomatis untuk setiap tiket.', color: 'blue' },
    { icon: 'message-square', title: 'Komunikasi Terpadu', desc: 'Balas dan diskusi langsung di tiket. Histori percakapan tersimpan permanen untuk referensi.', color: 'purple' },
    { icon: 'bar-chart-2', title: 'Analitik Real-Time', desc: 'Dashboard interaktif dengan grafik tren, distribusi status, dan statistik performa tim.', color: 'pink' },
    { icon: 'bell', title: 'Notifikasi Instan', desc: 'Pemberitahuan otomatis saat tiket dibalas, statusnya berubah, atau ada pembaruan penting.', color: 'orange' },
    { icon: 'upload-cloud', title: 'Lampiran File', desc: 'Sertakan screenshot, dokumen, atau file pendukung langsung pada tiket dengan mudah.', color: 'teal' },
    { icon: 'shield', title: 'Keamanan Berlapis', desc: 'Proteksi CSRF, validasi ketat, role-based access control, dan session yang aman.', color: 'blue' },
]

const steps = [
    { num: '01', title: 'Daftar & Masuk', desc: 'Buat akun gratis dalam hitungan detik. Tidak perlu kartu kredit.', icon: 'user-plus', gradient: 'from-blue-500 to-blue-600' },
    { num: '02', title: 'Buat Tiket', desc: 'Deskripsikan masalah, pilih kategori dan prioritas, lalu kirim tiket Anda.', icon: 'edit-3', gradient: 'from-blue-600 to-cyan-500' },
    { num: '03', title: 'Pantau & Selesai', desc: 'Terima notifikasi pembaruan dan pantau status tiket hingga terselesaikan.', icon: 'check-circle', gradient: 'from-cyan-500 to-blue-500' },
]

const heroStats = [
    { value: '99.9%', label: 'Uptime Sistem' },
    { value: '< 2 Jam', label: 'Rata-rata Respons' },
    { value: '10rb+', label: 'Tiket Terselesaikan' },
]

const stats = [
    { value: '10.000+', label: 'Tiket Diselesaikan' },
    { value: '500+', label: 'Pengguna Aktif' },
    { value: '99.9%', label: 'Tingkat Kepuasan' },
    { value: '< 2 Jam', label: 'Rata-rata Respons' },
]

onMounted(async () => {
    window.addEventListener('scroll', handleScroll)
    await nextTick()
    feather.replace()

    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1'
                entry.target.style.transform = 'translateY(0)'
            }
        })
    }, { threshold: 0.1 })

    document.querySelectorAll('.card-hover').forEach(el => {
        el.style.opacity = '0'
        el.style.transform = 'translateY(30px)'
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
        observer.observe(el)
    })
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
    <div class="bg-slate-50 text-gray-900 overflow-x-hidden">

        <!-- ── NAVBAR ─────────────────────────────── -->
        <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 nav-scroll"
             :style="navbarScrolled
                 ? { background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }
                 : { background: 'transparent', backdropFilter: 'none', borderBottom: 'none', boxShadow: 'none' }">
            <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <router-link to="/" class="flex items-center gap-3 group">
                    <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <i data-feather="activity" class="w-5 h-5 text-white"></i>
                    </div>
                    <span class="text-xl font-bold text-gray-900">TickTrack</span>
                </router-link>
                <div class="hidden md:flex items-center gap-8">
                    <a href="#fitur" @click="scrollToSection($event, '#fitur')" class="text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium">Fitur</a>
                    <a href="#cara-kerja" @click="scrollToSection($event, '#cara-kerja')" class="text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium">Cara Kerja</a>
                    <a href="#statistik" @click="scrollToSection($event, '#statistik')" class="text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium">Statistik</a>
                </div>
                <div class="flex items-center gap-3">
                    <button @click="goToLogin" class="hidden md:inline-flex px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Masuk</button>
                    <button @click="goToRegister" class="hidden md:inline-flex px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all glow-btn">
                        Daftar Gratis
                    </button>

                    <!-- Mobile Menu Button -->
                    <button @click="toggleMobileMenu" class="md:hidden p-2 text-gray-600 hover:text-blue-600 focus:outline-none">
                        <i data-feather="menu" class="w-6 h-6"></i>
                    </button>
                </div>
            </div>

            <!-- Mobile Menu Panel -->
            <div v-show="mobileMenuOpen" class="md:hidden bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div class="px-6 py-4 space-y-4 flex flex-col">
                    <a href="#fitur" @click="scrollToSection($event, '#fitur')" class="text-base font-medium text-gray-600 hover:text-blue-600">Fitur</a>
                    <a href="#cara-kerja" @click="scrollToSection($event, '#cara-kerja')" class="text-base font-medium text-gray-600 hover:text-blue-600">Cara Kerja</a>
                    <a href="#statistik" @click="scrollToSection($event, '#statistik')" class="text-base font-medium text-gray-600 hover:text-blue-600">Statistik</a>
                    <div class="h-px bg-gray-100 my-2"></div>
                    <button @click="goToLogin" class="text-base font-medium text-gray-600 hover:text-blue-600 text-left">Masuk</button>
                    <button @click="goToRegister" class="inline-flex justify-center px-5 py-3 text-base font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all text-center">Daftar Gratis</button>
                </div>
            </div>
        </nav>

        <!-- ── HERO ───────────────────────────────── -->
        <section class="hero-gradient relative min-h-screen flex items-center overflow-hidden">
            <!-- Orbs -->
            <div class="orb w-96 h-96 bg-blue-300 top-20 -left-32"></div>
            <div class="orb w-80 h-80 bg-cyan-300 bottom-20 -right-20"></div>
            <div class="orb w-64 h-64 bg-sky-200 top-1/2 left-1/2 -translate-x-1/2"></div>

            <!-- Grid lines -->
            <div class="absolute inset-0 opacity-20" style="background-image: linear-gradient(rgba(0,0,0,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.05) 1px,transparent 1px);background-size:60px 60px;"></div>

            <div class="max-w-7xl mx-auto px-6 py-32 relative z-10">
                <div class="max-w-4xl mx-auto text-center">
                    <!-- Badge -->
                    <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-md border border-white rounded-full text-sm font-semibold text-blue-700 mb-8 shadow-sm">
                        <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse-slow"></span>
                        Platform Helpdesk Generasi Terbaru
                        <i data-feather="arrow-right" class="w-3 h-3"></i>
                    </div>

                    <!-- Headline -->
                    <h1 class="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight text-gray-900">
                        Kelola Setiap<br>
                        <span class="gradient-text">Tiket Pengaduan</span><br>
                        Dengan Presisi
                    </h1>

                    <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
                        TickTrack menghadirkan sistem helpdesk modern yang membantu tim Anda merespons lebih cepat, melacak setiap tiket secara real-time, dan meningkatkan kepuasan pengguna.
                    </p>

                    <!-- CTA Buttons -->
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                        <button @click="goToRegister" class="group inline-flex items-center gap-3 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl hover:from-blue-700 hover:to-blue-800 transition-all glow-btn transform hover:scale-105">
                            <i data-feather="zap" class="w-5 h-5 group-hover:animate-bounce"></i>
                            Mulai Gratis Sekarang
                        </button>
                        <a href="#fitur" @click="scrollToSection($event, '#fitur')" class="inline-flex items-center gap-3 px-8 py-4 text-base font-semibold text-gray-700 bg-white border border-gray-200 rounded-2xl hover:border-blue-300 hover:shadow-md transition-all">
                            <i data-feather="play-circle" class="w-5 h-5 text-blue-600"></i>
                            Lihat Fitur
                        </a>
                    </div>

                    <!-- Hero Stats -->
                    <div class="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
                        <div v-for="(s, i) in heroStats" :key="i" class="glass shadow-sm rounded-2xl p-5 text-center transform hover:-translate-y-1 transition-transform">
                            <div class="text-3xl font-black text-gray-900 stat-number">{{ s.value }}</div>
                            <div class="text-sm font-semibold text-gray-500 mt-1">{{ s.label }}</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Wave -->
            <div class="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 20C480 40 240 80 0 40L0 80Z" fill="#ffffff"/>
                </svg>
            </div>
        </section>

        <!-- ── FITUR ──────────────────────────────── -->
        <section id="fitur" class="bg-white py-24">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <div class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-4">
                        <i data-feather="star" class="w-4 h-4"></i> Fitur Unggulan
                    </div>
                    <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">Semua yang Anda Butuhkan</h2>
                    <p class="text-gray-500 text-lg max-w-xl mx-auto">Satu platform lengkap untuk mengelola seluruh siklus tiket pengaduan dari awal hingga selesai.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div v-for="(f, i) in features" :key="i" class="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm card-hover cursor-default">
                        <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                             :class="`bg-${f.color}-50`">
                            <i :data-feather="f.icon" class="w-7 h-7" :class="`text-${f.color}-600`"></i>
                        </div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">{{ f.title }}</h3>
                        <p class="text-base text-gray-500 leading-relaxed">{{ f.desc }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- ── CARA KERJA ─────────────────────────── -->
        <section id="cara-kerja" class="bg-slate-50 py-24 border-y border-gray-100">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <div class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-4">
                        <i data-feather="cpu" class="w-4 h-4"></i> Cara Kerja
                    </div>
                    <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">Sederhana & Efisien</h2>
                    <p class="text-gray-500 text-lg max-w-xl mx-auto">Hanya tiga langkah untuk memulai mengelola pengaduan secara profesional.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    <!-- Connector line -->
                    <div class="hidden md:block absolute top-[4.5rem] left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-blue-200 to-cyan-200"></div>

                    <div v-for="(s, i) in steps" :key="i" class="text-center group relative z-10">
                        <div class="w-36 h-36 bg-white rounded-full flex flex-col items-center justify-center mx-auto mb-6 shadow-xl border border-gray-50 group-hover:-translate-y-2 transition-transform">
                            <span class="text-sm font-black text-gray-300 mb-1">{{ s.num }}</span>
                            <div class="w-12 h-12 rounded-xl flex items-center justify-center shadow-md bg-gradient-to-br"
                                 :class="s.gradient">
                                <i :data-feather="s.icon" class="w-6 h-6 text-white"></i>
                            </div>
                        </div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">{{ s.title }}</h3>
                        <p class="text-gray-500 text-base leading-relaxed max-w-xs mx-auto">{{ s.desc }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- ── STATISTIK ──────────────────────────── -->
        <section id="statistik" class="bg-white py-24">
            <div class="max-w-7xl mx-auto px-6">
                <div class="rounded-[2.5rem] overflow-hidden relative shadow-2xl" style="background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%);">
                    <div class="absolute inset-0 opacity-20" style="background-image:radial-gradient(circle at 2px 2px,rgba(255,255,255,.4) 1px,transparent 0);background-size:32px 32px;"></div>
                    
                    <div class="relative z-10 p-12 md:p-20">
                        <div class="text-center mb-16">
                            <h2 class="text-4xl md:text-5xl font-black text-white mb-4">Dipercaya & Terbukti</h2>
                            <p class="text-blue-100 text-lg max-w-lg mx-auto">Angka yang berbicara tentang kualitas layanan platform kami.</p>
                        </div>
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/20">
                            <div v-for="(stat, index) in stats" :key="index" class="text-center" :class="index === 0 ? 'border-none' : ''">
                                <div class="text-4xl md:text-5xl font-black text-white mb-2 stat-number">{{ stat.value }}</div>
                                <div class="text-base font-medium text-blue-100">{{ stat.label }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- ── CTA SECTION ────────────────────────── -->
        <section class="bg-slate-50 py-24 border-t border-gray-100">
            <div class="max-w-4xl mx-auto px-6 text-center">
                <div class="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-bold mb-6">
                    <span class="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse-slow"></span>
                    Gratis 100% untuk Memulai
                </div>
                <h2 class="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
                    Siap Tingkatkan<br><span class="gradient-text">Layanan Anda?</span>
                </h2>
                <p class="text-gray-500 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                    Bergabung sekarang dan rasakan perbedaan dalam mengelola pengaduan pelanggan secara profesional dan tertata.
                </p>
                <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button @click="goToRegister" class="group inline-flex items-center gap-3 px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl hover:from-blue-700 hover:to-blue-800 transition-all glow-btn transform hover:scale-105 w-full sm:w-auto justify-center">
                        <i data-feather="user-plus" class="w-5 h-5"></i>
                        Daftar Sekarang — Gratis
                    </button>
                    <button @click="goToLogin" class="inline-flex items-center gap-3 px-10 py-4 text-lg font-bold text-gray-700 bg-white border-2 border-gray-200 rounded-2xl hover:border-blue-500 hover:text-blue-600 transition-all w-full sm:w-auto justify-center shadow-sm">
                        <i data-feather="log-in" class="w-5 h-5"></i>
                        Sudah Punya Akun
                    </button>
                </div>
            </div>
        </section>

        <!-- ── FOOTER ─────────────────────────────── -->
        <footer class="bg-white border-t border-gray-200 py-10">
            <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-md">
                        <i data-feather="activity" class="w-5 h-5 text-white"></i>
                    </div>
                    <span class="text-lg font-black text-gray-900">TickTrack</span>
                    <span class="text-gray-300">|</span>
                    <span class="text-sm font-medium text-gray-500">Sistem Helpdesk & Ticketing</span>
                </div>
                <p class="text-sm font-medium text-gray-400">&copy; {{ new Date().getFullYear() }} TickTrack. Hak cipta dilindungi.</p>
            </div>
        </footer>
    </div>
</template>

<style scoped>
.hero-gradient { background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #f3e8ff 100%); }
.glass { background: rgba(255,255,255,0.7); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.8); }
.glow-btn { box-shadow: 0 8px 30px rgba(37,99,235,0.4); }
.gradient-text { background: linear-gradient(135deg, #2563eb 0%, #0ea5e9 50%, #3b82f6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.card-hover { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
.card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.08); }
.orb { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.5; }
.nav-scroll { transition: all 0.3s ease; }
.stat-number { font-variant-numeric: tabular-nums; }

@keyframes pulse-slow {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}
.animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }

html {
    scroll-behavior: smooth;
}
</style>
