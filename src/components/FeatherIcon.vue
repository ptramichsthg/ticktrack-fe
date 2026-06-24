<script setup>
import feather from 'feather-icons'
import { computed, onMounted, ref, watch } from 'vue'

const props = defineProps({
    name: {
        type: String,
        required: true,
    },
    size: {
        type: [String, Number],
        default: 24,
    },
    strokeWidth: {
        type: [String, Number],
        default: 2,
    },
    class: {
        type: String,
        default: '',
    },
})

const iconRef = ref(null)

const renderIcon = () => {
    if (!iconRef.value) return
    
    const icon = feather.icons[props.name]
    if (!icon) {
        console.warn(`Feather icon "${props.name}" not found`)
        return
    }
    
    iconRef.value.innerHTML = icon.toSvg({
        width: props.size,
        height: props.size,
        'stroke-width': props.strokeWidth,
    })
}

onMounted(() => {
    renderIcon()
})

watch(() => [props.name, props.size, props.strokeWidth], () => {
    renderIcon()
})
</script>

<template>
    <span
        ref="iconRef"
        class="inline-flex items-center justify-center feather-icon"
        :class="props.class"
        :style="{ width: `${props.size}px`, height: `${props.size}px` }"
        aria-hidden="true"
    />
</template>

<style scoped>
.feather-icon {
    line-height: 0;
    flex-shrink: 0;
}

.feather-icon :deep(svg) {
    display: block;
    width: 100%;
    height: 100%;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    fill: none;
}
</style>
