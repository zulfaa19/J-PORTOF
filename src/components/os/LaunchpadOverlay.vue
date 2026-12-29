<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, X } from 'lucide-vue-next'
import { APP_REGISTRY, openApp, osState, type AppId } from '@/stores/osStore'

const q = ref('')
const apps = computed(() => {
  const list = (Object.keys(APP_REGISTRY) as AppId[]).map((id) => APP_REGISTRY[id])
  const s = q.value.trim().toLowerCase()
  if (!s) return list
  return list.filter((a) => `${a.name} ${a.title}`.toLowerCase().includes(s))
})
</script>

<template>
  <div
    v-if="osState.launchpadOpen"
    class="fixed inset-0 z-[75] flex flex-col items-center bg-black/55 px-6 pb-28 pt-14 text-white backdrop-blur-2xl"
    @click.self="osState.launchpadOpen = false"
  >
    <div class="flex w-full max-w-[340px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
      <Search class="h-4 w-4 text-white/60" />
      <input
        v-model="q"
        type="text"
        placeholder="Cari aplikasi..."
        class="w-full bg-transparent text-[13px] text-white placeholder-white/50 outline-none"
      />
      <button type="button" aria-label="Close launchpad" @click="osState.launchpadOpen = false">
        <X class="h-4 w-4 text-white/60 hover:text-white" />
      </button>
    </div>

    <div class="mt-10 grid w-full max-w-[780px] grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-4 md:grid-cols-5">
      <button
        v-for="app in apps"
        :key="app.id"
        type="button"
        class="group flex flex-col items-center gap-2 rounded-2xl p-2 transition-transform hover:scale-105 active:scale-95"
        @click="openApp(app.id)"
      >
        <img :src="app.icon" :alt="app.name" class="h-16 w-16 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]" />
        <span class="text-center text-[12px] font-medium text-white/90">{{ app.name }}</span>
      </button>
    </div>
  </div>
</template>
