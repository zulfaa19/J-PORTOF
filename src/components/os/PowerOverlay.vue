<script setup lang="ts">
import { computed, ref } from 'vue'
import { Lock } from 'lucide-vue-next'
import { osState } from '@/stores/osStore'
import { PORTFOLIO } from '@/data/portfolio'

const timeStr = computed(() =>
  new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
)
const dateStr = computed(() =>
  new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })
)
const hovering = ref(false)
</script>

<template>
  <!-- Sleep Overlay -->
  <div
    v-if="osState.powerState === 'sleeping'"
    class="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-black text-white/30"
    @click="osState.powerState = 'active'"
  >
    <p class="text-[12px] tracking-wide">Klik di mana saja untuk bangun</p>
  </div>

  <!-- Lock Screen -->
  <div
    v-if="osState.powerState === 'locked'"
    class="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#090b12]/80 px-6 py-16 text-white backdrop-blur-3xl"
    @click="osState.powerState = 'active'"
  >
    <div class="text-center">
      <div class="text-[18px] font-medium text-white/80">{{ dateStr }}</div>
      <div class="mt-1 text-[76px] font-semibold leading-none tracking-[-0.04em] tabular-nums">{{ timeStr }}</div>
    </div>

    <div class="flex flex-col items-center gap-3">
      <img
        :src="PORTFOLIO.profile.photos.about"
        :alt="PORTFOLIO.profile.fullName"
        class="h-20 w-20 rounded-full object-cover object-top ring-2 ring-white/30 shadow-2xl"
      />
      <div class="text-[16px] font-semibold">{{ PORTFOLIO.profile.fullName }}</div>
      <button
        type="button"
        class="mt-1 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-5 py-2 text-[12.5px] font-medium backdrop-blur-xl transition-transform hover:bg-white/25 active:scale-95"
        @mouseenter="hovering = true"
        @mouseleave="hovering = false"
        @click.stop="osState.powerState = 'active'"
      >
        <Lock class="h-3.5 w-3.5" />
        <span>Masuk ke Desktop</span>
      </button>
    </div>
  </div>
</template>
