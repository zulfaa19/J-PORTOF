<script setup lang="ts">
import { computed, ref } from 'vue'
import { Info, LayoutGrid, Monitor, Moon, Palette, Sun, Wallpaper } from 'lucide-vue-next'
import { WALLPAPERS } from '@/data/wallpapers'
import { osState, resetWidgets, type FontChoice, type WidgetId } from '@/stores/osStore'
import { PORTFOLIO } from '@/data/portfolio'

const wpFilter = ref<'all' | 'motion' | 'still'>('all')
const filteredWps = computed(() => {
  if (wpFilter.value === 'all') return WALLPAPERS
  return WALLPAPERS.filter((w) => w.category === wpFilter.value)
})

const tabs = [
  { id: 'appearance' as const, label: 'Appearance', icon: Palette },
  { id: 'wallpaper' as const, label: 'Wallpaper', icon: Wallpaper },
  { id: 'widgets' as const, label: 'Widgets', icon: LayoutGrid },
  { id: 'displays' as const, label: 'Displays', icon: Monitor },
  { id: 'about' as const, label: 'About', icon: Info },
]

const widgetMeta: { id: WidgetId; label: string }[] = [
  { id: 'activity', label: 'Creative Journey Activity' },
  { id: 'weather', label: 'Weather (Malang)' },
  { id: 'clock', label: 'Analog Clock (WIB)' },
  { id: 'profile', label: 'Profile Card' },
  { id: 'music', label: 'Music Player' },
  { id: 'pinned', label: 'Pinned Work' },
  { id: 'memo', label: 'Quick Memo' },
]

const fontChoices: { id: FontChoice; label: string }[] = [
  { id: 'jakarta', label: 'Plus Jakarta Sans' },
  { id: 'inter', label: 'Inter' },
  { id: 'geist', label: 'Geist' },
]
</script>

<template>
  <div class="flex h-full w-full overflow-hidden">
    <!-- Sidebar -->
    <aside class="hidden w-[196px] shrink-0 flex-col gap-0.5 border-r border-black/[0.07] bg-black/[0.03] p-2.5 dark:border-white/[0.07] dark:bg-white/[0.025] sm:flex">
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        class="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] transition-colors"
        :class="osState.settingsTab === t.id ? 'bg-[#0a84ff] font-medium text-white' : 'hover:bg-black/5 dark:hover:bg-white/5'"
        @click="osState.settingsTab = t.id"
      >
        <component :is="t.icon" class="h-4 w-4 shrink-0 opacity-85" />
        <span>{{ t.label }}</span>
      </button>
    </aside>

    <!-- Content -->
    <div class="os-scroll flex-1 overflow-y-auto p-5">
      <!-- Mobile Pills -->
      <div class="no-scrollbar mb-4 flex gap-1.5 overflow-x-auto sm:hidden">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          class="shrink-0 rounded-full px-3 py-1 text-[11px] font-medium"
          :class="osState.settingsTab === t.id ? 'bg-[#0a84ff] text-white' : 'bg-black/10 dark:bg-white/10'"
          @click="osState.settingsTab = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <!-- Appearance -->
      <div v-if="osState.settingsTab === 'appearance'" class="mx-auto max-w-[540px] space-y-4">
        <h2 class="text-[16px] font-bold">Appearance</h2>
        <div class="divide-y divide-black/[0.06] rounded-xl bg-white px-4 ring-[0.5px] ring-black/10 dark:divide-white/[0.07] dark:bg-white/[0.05] dark:ring-white/10">
          <div class="flex items-center justify-between py-3">
            <span class="text-[13px] font-medium">Theme</span>
            <div class="inline-flex gap-1.5">
              <button
                type="button"
                class="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-medium"
                :class="osState.theme === 'light' ? 'bg-[#0a84ff] text-white' : 'bg-black/[0.06] dark:bg-white/10'"
                @click="osState.theme = 'light'"
              >
                <Sun class="h-3.5 w-3.5" /> Light
              </button>
              <button
                type="button"
                class="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-medium"
                :class="osState.theme === 'dark' ? 'bg-[#0a84ff] text-white' : 'bg-black/[0.06] dark:bg-white/10'"
                @click="osState.theme = 'dark'"
              >
                <Moon class="h-3.5 w-3.5" /> Dark
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between gap-4 py-3">
            <span class="text-[13px] font-medium">System font</span>
            <select
              v-model="osState.font"
              class="rounded-lg border border-black/10 bg-black/[0.04] px-2.5 py-1.5 text-[12px] outline-none dark:border-white/15 dark:bg-[#24262e]"
            >
              <option v-for="f in fontChoices" :key="f.id" :value="f.id">{{ f.label }}</option>
            </select>
          </div>

          <div class="flex items-center justify-between py-3">
            <span class="text-[13px] font-medium">Language</span>
            <div class="inline-flex rounded-lg bg-black/[0.06] p-0.5 text-[12px] dark:bg-white/10">
              <button type="button" class="rounded-md px-3 py-1" :class="osState.language === 'en' && 'bg-[#0a84ff] text-white'" @click="osState.language = 'en'">EN</button>
              <button type="button" class="rounded-md px-3 py-1" :class="osState.language === 'id' && 'bg-[#0a84ff] text-white'" @click="osState.language = 'id'">ID</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Wallpaper -->
      <div v-else-if="osState.settingsTab === 'wallpaper'" class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-[16px] font-bold">Wallpaper (16 Offline)</h2>
          <div class="flex items-center gap-2">
            <div class="inline-flex rounded-lg bg-black/[0.06] p-0.5 text-[11px] font-medium dark:bg-white/10">
              <button type="button" class="rounded px-2 py-1" :class="wpFilter === 'all' && 'bg-white text-black dark:bg-white/20 dark:text-white'" @click="wpFilter = 'all'">All</button>
              <button type="button" class="rounded px-2 py-1" :class="wpFilter === 'motion' && 'bg-white text-black dark:bg-white/20 dark:text-white'" @click="wpFilter = 'motion'">Dynamic</button>
              <button type="button" class="rounded px-2 py-1" :class="wpFilter === 'still' && 'bg-white text-black dark:bg-white/20 dark:text-white'" @click="wpFilter = 'still'">Still</button>
            </div>
            <button
              type="button"
              class="rounded-lg px-2.5 py-1 text-[11px] font-medium"
              :class="osState.animateWallpaper ? 'bg-[#0a84ff] text-white' : 'bg-black/[0.06] dark:bg-white/10'"
              @click="osState.animateWallpaper = !osState.animateWallpaper"
            >
              {{ osState.animateWallpaper ? 'Motion On' : 'Motion Off' }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          <button
            v-for="w in filteredWps"
            :key="w.id"
            type="button"
            class="group overflow-hidden rounded-xl border-2 text-left transition-transform active:scale-95"
            :class="osState.wallpaperId === w.id ? 'border-[#0a84ff] ring-2 ring-[#0a84ff]/30' : 'border-transparent'"
            @click="osState.wallpaperId = w.id"
          >
            <div class="relative aspect-[16/10] w-full overflow-hidden" :style="{ background: w.preview }">
              <img :src="w.thumbnail" :alt="w.label" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <span v-if="w.kind === 'video'" class="absolute right-1.5 top-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                LIVE
              </span>
            </div>
            <div class="truncate bg-black/[0.04] px-2 py-1 text-[11px] font-medium dark:bg-white/[0.05]">{{ w.label }}</div>
          </button>
        </div>
      </div>

      <!-- Widgets -->
      <div v-else-if="osState.settingsTab === 'widgets'" class="mx-auto max-w-[540px] space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-[16px] font-bold">Desktop Widgets</h2>
          <button type="button" class="rounded-lg bg-[#0a84ff] px-3 py-1.5 text-[11.5px] font-medium text-white" @click="resetWidgets()">
            Reset Layout
          </button>
        </div>
        <div class="divide-y divide-black/[0.06] rounded-xl bg-white px-4 ring-[0.5px] ring-black/10 dark:divide-white/[0.07] dark:bg-white/[0.05] dark:ring-white/10">
          <div v-for="wm in widgetMeta" :key="wm.id" class="flex items-center justify-between py-2.5">
            <span class="text-[13px]">{{ wm.label }}</span>
            <button
              type="button"
              class="rounded-full px-3 py-1 text-[11px] font-semibold transition-colors"
              :class="osState.widgets[wm.id].visible ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-black/10 opacity-60 dark:bg-white/10'"
              @click="osState.widgets[wm.id].visible = !osState.widgets[wm.id].visible"
            >
              {{ osState.widgets[wm.id].visible ? 'Shown' : 'Hidden' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Displays -->
      <div v-else-if="osState.settingsTab === 'displays'" class="mx-auto max-w-[540px] space-y-4">
        <h2 class="text-[16px] font-bold">Displays</h2>
        <div class="rounded-xl bg-white p-4 ring-[0.5px] ring-black/10 dark:bg-white/[0.05] dark:ring-white/10">
          <div class="mb-2 flex items-center justify-between text-[13px] font-medium">
            <span>Brightness</span>
            <span class="tabular-nums opacity-70">{{ osState.brightness }}%</span>
          </div>
          <input v-model.number="osState.brightness" type="range" min="45" max="100" class="w-full accent-[#0a84ff]" />
        </div>
      </div>

      <!-- About -->
      <div v-else class="mx-auto max-w-[500px] space-y-4 text-center">
        <img :src="PORTFOLIO.profile.photos.about" :alt="PORTFOLIO.profile.fullName" class="mx-auto h-24 w-24 rounded-full object-cover object-top shadow-xl ring-2 ring-white/20" />
        <div>
          <h2 class="text-[20px] font-bold">Porto Mac OS</h2>
          <p class="text-[12.5px] opacity-65">Offline Desktop Portfolio · Vue 3 + Vite + Tailwind CSS</p>
        </div>
        <div class="divide-y divide-black/[0.06] rounded-xl bg-white px-4 text-left text-[12.5px] ring-[0.5px] ring-black/10 dark:divide-white/[0.07] dark:bg-white/[0.05] dark:ring-white/10">
          <div class="flex justify-between py-2.5"><span class="opacity-60">Owner</span><span class="font-medium">{{ PORTFOLIO.profile.fullName }}</span></div>
          <div class="flex justify-between py-2.5"><span class="opacity-60">Program</span><span class="font-medium">{{ PORTFOLIO.profile.program }}</span></div>
          <div class="flex justify-between py-2.5"><span class="opacity-60">Campus</span><span class="font-medium">{{ PORTFOLIO.profile.university }}</span></div>
          <div class="flex justify-between py-2.5"><span class="opacity-60">IPK</span><span class="font-medium tabular-nums">{{ PORTFOLIO.profile.gpa }}</span></div>
          <div class="flex justify-between py-2.5"><span class="opacity-60">Offline Assets</span><span class="font-medium">Fonts, Icons, Wallpapers & Images</span></div>
        </div>
      </div>
    </div>
  </div>
</template>
