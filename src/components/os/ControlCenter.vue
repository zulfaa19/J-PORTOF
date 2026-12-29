<script setup lang="ts">
import {
  Bluetooth,
  Languages,
  Moon,
  Play,
  Pause,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-vue-next'
import {
  activeTrack,
  closeAllMenus,
  openApp,
  osState,
  resetWidgets,
  setMusicVolume,
  togglePlayMusic,
} from '@/stores/osStore'
</script>

<template>
  <div
    v-if="osState.controlCenterOpen"
    class="fixed right-2.5 top-[38px] z-[70] w-[304px] max-w-[calc(100vw-20px)] rounded-[20px] border border-white/15 bg-[#1b1c24]/[0.88] p-3 text-white shadow-[0_24px_60px_rgba(0,0,0,0.58)] backdrop-blur-2xl"
    @click.stop
  >
    <div class="grid grid-cols-2 gap-2.5">
      <!-- Connectivity -->
      <div class="flex flex-col gap-2 rounded-[14px] border border-white/10 bg-white/[0.06] p-2.5">
        <div class="flex items-center gap-2">
          <div class="flex h-7 w-7 items-center justify-center rounded-full bg-[#0a84ff] text-white">
            <Wifi class="h-3.5 w-3.5" />
          </div>
          <div class="min-w-0 leading-tight">
            <div class="text-[11.5px] font-semibold">Offline Mode</div>
            <div class="text-[9.5px] text-white/55">100% Lokal</div>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <div class="flex h-7 w-7 items-center justify-center rounded-full bg-[#0a84ff] text-white">
            <Bluetooth class="h-3.5 w-3.5" />
          </div>
          <div class="min-w-0 leading-tight">
            <div class="text-[11.5px] font-semibold">Porto Mac</div>
            <div class="text-[9.5px] text-white/55">Ready</div>
          </div>
        </div>
      </div>

      <!-- Quick toggles -->
      <div class="grid grid-rows-2 gap-2">
        <button
          type="button"
          class="flex items-center gap-2 rounded-[14px] border border-white/10 bg-white/[0.06] px-2.5 text-left transition-colors hover:bg-white/[0.12]"
          @click="osState.theme = osState.theme === 'dark' ? 'light' : 'dark'"
        >
          <div
            class="flex h-7 w-7 items-center justify-center rounded-full"
            :class="osState.theme === 'dark' ? 'bg-indigo-500 text-white' : 'bg-amber-400 text-black'"
          >
            <Moon v-if="osState.theme === 'dark'" class="h-3.5 w-3.5" />
            <Sun v-else class="h-3.5 w-3.5" />
          </div>
          <div class="leading-tight">
            <div class="text-[11.5px] font-semibold">{{ osState.theme === 'dark' ? 'Dark' : 'Light' }}</div>
            <div class="text-[9.5px] text-white/55">Mode</div>
          </div>
        </button>

        <button
          type="button"
          class="flex items-center gap-2 rounded-[14px] border border-white/10 bg-white/[0.06] px-2.5 text-left transition-colors hover:bg-white/[0.12]"
          @click="osState.language = osState.language === 'en' ? 'id' : 'en'"
        >
          <div class="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white">
            <Languages class="h-3.5 w-3.5" />
          </div>
          <div class="leading-tight">
            <div class="text-[11.5px] font-semibold">{{ osState.language === 'id' ? 'Indonesia' : 'English' }}</div>
            <div class="text-[9.5px] text-white/55">Bahasa</div>
          </div>
        </button>
      </div>
    </div>

    <!-- Display brightness -->
    <div class="mt-2.5 rounded-[14px] border border-white/10 bg-white/[0.06] px-3 py-2.5">
      <div class="mb-1.5 flex items-center justify-between text-[11px] font-medium text-white/80">
        <span>Display</span>
        <span class="tabular-nums text-white/55">{{ osState.brightness }}%</span>
      </div>
      <input
        v-model.number="osState.brightness"
        type="range"
        min="45"
        max="100"
        aria-label="Display brightness"
        class="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-white"
      />
    </div>

    <!-- Sound -->
    <div class="mt-2.5 rounded-[14px] border border-white/10 bg-white/[0.06] px-3 py-2.5">
      <div class="mb-1.5 flex items-center justify-between text-[11px] font-medium text-white/80">
        <span>Sound</span>
        <button
          type="button"
          class="text-white/60 hover:text-white"
          :aria-label="osState.muted ? 'Unmute' : 'Mute'"
          @click="osState.muted = !osState.muted"
        >
          <VolumeX v-if="osState.muted" class="h-3.5 w-3.5" />
          <Volume2 v-else class="h-3.5 w-3.5" />
        </button>
      </div>
      <input
        :value="osState.muted ? 0 : osState.musicVolume"
        type="range"
        min="0"
        max="1"
        step="0.02"
        aria-label="Volume"
        class="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-white"
        @input="osState.muted = false; setMusicVolume(Number(($event.target as HTMLInputElement).value))"
      />
    </div>

    <!-- Now playing -->
    <div class="mt-2.5 flex items-center justify-between gap-2.5 rounded-[14px] border border-white/10 bg-white/[0.06] p-2.5">
      <div class="flex min-w-0 items-center gap-2.5">
        <img :src="activeTrack.coverImage" alt="" class="h-9 w-9 shrink-0 rounded-[8px] object-cover" />
        <div class="min-w-0 leading-tight">
          <div class="truncate text-[12px] font-semibold">{{ activeTrack.title }}</div>
          <div class="truncate text-[10px] text-white/55">{{ activeTrack.artist }}</div>
        </div>
      </div>
      <button
        type="button"
        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
        @click="togglePlayMusic()"
      >
        <Pause v-if="osState.isPlaying" class="h-3.5 w-3.5 fill-current" />
        <Play v-else class="ml-0.5 h-3.5 w-3.5 fill-current" />
      </button>
    </div>

    <!-- Footer Actions -->
    <div class="mt-2.5 grid grid-cols-2 gap-2">
      <button
        type="button"
        class="flex items-center justify-center gap-1.5 rounded-[11px] bg-white/[0.08] py-1.5 text-[11px] font-medium hover:bg-white/[0.14]"
        @click="osState.animateWallpaper = !osState.animateWallpaper"
      >
        <Sparkles class="h-3 w-3" />
        <span>{{ osState.animateWallpaper ? 'Live WP On' : 'Still WP' }}</span>
      </button>
      <button
        type="button"
        class="rounded-[11px] bg-white/[0.08] py-1.5 text-[11px] font-medium hover:bg-white/[0.14]"
        @click="resetWidgets(); closeAllMenus(); openApp('settings', { settingsTab: 'wallpaper' })"
      >
        Settings…
      </button>
    </div>
  </div>
</template>
