<script setup>
import { onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from '@/components/app/Navbar.vue'
import feather from 'feather-icons'

const route = useRoute()

const renderIcons = async () => {
    await nextTick()
    feather.replace()
}

watch(() => route.path, renderIcons)
onMounted(renderIcons)
</script>

<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50">
        <Navbar />
        <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <router-view></router-view>
        </main>
    </div>
</template>
