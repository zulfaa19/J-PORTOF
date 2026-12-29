<script setup lang="ts">
import { currentWallpaper, osState } from '@/stores/osStore'
import { computed } from 'vue'

const brightnessFilter = computed(() => {
  const b = Math.max(40, Math.min(100, osState.brightness)) / 100
  return `brightness(${b})`
})
</script>

<template>
  <div
    aria-hidden="true"
    data-wallpaper-active="true"
    class="pointer-events-none absolute inset-0 bg-black"
    style="contain: strict;"
  >
    <div
      class="absolute inset-0 overflow-hidden transition-[filter] duration-150"
      :style="{
        background: currentWallpaper.background,
        filter: brightnessFilter,
        contain: 'strict',
      }"
    >
      <template v-if="currentWallpaper.kind === 'video' && osState.animateWallpaper">
        <img
          :src="currentWallpaper.poster"
          alt=""
          decoding="async"
          fetchpriority="high"
          class="absolute inset-0 h-full w-full object-cover"
        />
        <video
          :key="currentWallpaper.videoSrc"
          :src="currentWallpaper.videoSrc"
          :poster="currentWallpaper.poster"
          autoplay
          loop
          muted
          playsinline
          preload="auto"
          disablepictureinpicture
          disableremoteplayback
          class="absolute inset-0 h-full w-full transform-gpu object-cover opacity-100 transition-opacity duration-300"
        />
      </template>
      <img
        v-else
        :src="currentWallpaper.kind === 'video' ? currentWallpaper.poster : currentWallpaper.imageSrc"
        alt=""
        decoding="async"
        fetchpriority="high"
        class="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  </div>
</template>
