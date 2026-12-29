<script setup lang="ts">
import {
  ExternalLink,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-vue-next'
import {
  activeTrack,
  dismissQuickStart,
  formatTime,
  nextTrack,
  openApp,
  osState,
  prevTrack,
  selectTrack,
  setMusicVolume,
  togglePlayMusic,
} from '@/stores/osStore'
import { PORTFOLIO } from '@/data/portfolio'
</script>

<template>
  <div class="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#141720]/[0.74] p-3 text-white backdrop-blur-2xl select-none">
    <div aria-hidden="true" class="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

    <!-- Top Tabs & Video Toggle -->
    <div class="relative z-10 flex items-center justify-between gap-2">
      <div role="tablist" class="inline-flex items-center rounded-full bg-[#0f172aa6] p-[2px] text-[10.5px] font-medium">
        <button
          role="tab"
          type="button"
          :aria-selected="osState.musicTab === 'now' && !osState.musicVideoMode"
          class="rounded-full px-2.5 py-[3px] transition-colors"
          :class="
            osState.musicTab === 'now' && !osState.musicVideoMode
              ? 'bg-white text-[#111216] shadow-sm'
              : 'text-white/70 hover:text-white'
          "
          @click="osState.musicVideoMode = false; osState.musicTab = 'now'"
        >
          Now
        </button>
        <button
          role="tab"
          type="button"
          :aria-selected="osState.musicTab === 'recent' && !osState.musicVideoMode"
          class="rounded-full px-2.5 py-[3px] transition-colors"
          :class="
            osState.musicTab === 'recent' && !osState.musicVideoMode
              ? 'bg-white text-[#111216] shadow-sm'
              : 'text-white/70 hover:text-white'
          "
          @click="dismissQuickStart(); osState.musicVideoMode = false; osState.musicTab = 'recent'"
        >
          Recent
        </button>
      </div>

      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-full px-2 py-[3px] text-[10px] font-medium transition-colors"
          :class="osState.musicVideoMode ? 'bg-[#ff453a]/85 text-white' : 'bg-[#0f172aa6] text-[#ffffffbf] hover:bg-white/[0.14]'"
          @click="osState.musicVideoMode = !osState.musicVideoMode"
        >
          <Video class="h-3 w-3" />
          <span>Video</span>
        </button>
        <button
          type="button"
          aria-label="Toggle mute"
          class="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#0f172aa6] text-[#ffffffbf] hover:bg-white/[0.16] hover:text-white"
          @click="osState.muted = !osState.muted"
        >
          <VolumeX v-if="osState.muted" class="h-3 w-3" />
          <Volume2 v-else class="h-3 w-3" />
        </button>
      </div>
    </div>

    <!-- Video Mode (KKN UM-BBM preview) -->
    <div v-if="osState.musicVideoMode" class="relative z-10 mt-2 flex flex-1 items-center gap-3 overflow-hidden rounded-[12px] bg-black/50 p-2.5">
      <div class="relative h-full w-[150px] shrink-0 overflow-hidden rounded-[10px]">
        <img :src="PORTFOLIO.experiences.kkn.collageBackground" alt="Video KKN UM-BBM" class="h-full w-full object-cover" />
        <div class="absolute inset-0 flex items-center justify-center bg-black/30">
          <a
            :href="PORTFOLIO.experiences.kkn.youtubeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-105"
            aria-label="Watch KKN video on YouTube"
          >
            <Play class="ml-0.5 h-4 w-4 fill-current" />
          </a>
        </div>
      </div>
      <div class="min-w-0 flex-1">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-rose-300">KKN UM-BBM</div>
        <div class="mt-0.5 truncate text-[12.5px] font-semibold">Video Profil Desa Maguan</div>
        <p class="mt-0.5 line-clamp-2 text-[10px] text-white/65">Scriptwriter, voice over & video editor documentation.</p>
        <div class="mt-2 flex items-center gap-1.5">
          <a
            :href="PORTFOLIO.experiences.kkn.youtubeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[10px] font-medium hover:bg-white/25"
          >
            <span>YouTube</span>
            <ExternalLink class="h-2.5 w-2.5" />
          </a>
          <button
            type="button"
            class="rounded-full bg-white/10 px-2 py-1 text-[10px] font-medium hover:bg-white/20"
            @click="openApp('experience', { tab: 'kkn' })"
          >
            Detail KKN
          </button>
        </div>
      </div>
    </div>

    <!-- Recent Tab (exact match to states/state-2.png!) -->
    <div v-else-if="osState.musicTab === 'recent'" class="relative z-10 mt-2.5 grid flex-1 grid-cols-4 gap-2.5">
      <button
        v-for="(track, idx) in PORTFOLIO.playlist"
        :key="track.id"
        type="button"
        class="group flex flex-col text-left transition-transform active:scale-95"
        @click="selectTrack(idx, true); osState.musicTab = 'now'"
      >
        <div
          class="relative aspect-square w-full overflow-hidden rounded-[11px] ring-1 ring-white/15"
          :style="{ background: track.coverBg }"
        >
          <img :src="track.coverImage" :alt="track.title" class="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-105" />
          <div
            v-if="osState.activeTrackIndex === idx && osState.isPlaying"
            class="absolute bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/70"
          >
            <div class="flex h-2.5 items-end gap-[1.5px]">
              <span class="eq-bar h-2.5 w-[2px] bg-white" />
              <span class="eq-bar h-2.5 w-[2px] bg-white" style="animation-delay: 140ms" />
            </div>
          </div>
        </div>
        <div class="mt-1 truncate text-[10.5px] font-semibold leading-tight text-white/95">{{ track.title }}</div>
        <div class="truncate text-[9px] text-white/55">{{ track.artist }}</div>
      </button>
    </div>

    <!-- Now Playing Tab -->
    <div v-else class="relative z-10 flex flex-1 flex-col justify-between pt-2">
      <div class="flex items-center gap-3">
        <div
          class="relative h-[66px] w-[66px] shrink-0 overflow-hidden rounded-[12px] ring-1 ring-white/15"
          :style="{ background: activeTrack.coverBg }"
        >
          <img :src="activeTrack.coverImage" :alt="activeTrack.title" class="h-full w-full object-cover" />
          <button
            type="button"
            :aria-label="osState.isPlaying ? 'Pause' : 'Play'"
            class="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/40"
            @click="togglePlayMusic()"
          >
            <span class="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black shadow">
              <Pause v-if="osState.isPlaying" class="h-3.5 w-3.5 fill-current" />
              <Play v-else class="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
          </button>
        </div>

        <div class="min-w-0 flex-1">
          <div class="truncate text-[13.5px] font-semibold tracking-[-0.015em]">{{ activeTrack.title }}</div>
          <div class="truncate text-[11px] text-[#ffffffbf]">{{ activeTrack.artist }}</div>

          <div class="mt-2 flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <button type="button" aria-label="Previous" class="rounded-full p-1 text-white/75 hover:bg-white/10 hover:text-white" @click="prevTrack()">
                <SkipBack class="h-3.5 w-3.5 fill-current" />
              </button>
              <button
                type="button"
                :aria-label="osState.isPlaying ? 'Pause' : 'Play'"
                class="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111216] transition-transform hover:scale-105 active:scale-95"
                @click="togglePlayMusic()"
              >
                <Pause v-if="osState.isPlaying" class="h-4 w-4 fill-current" />
                <Play v-else class="ml-0.5 h-4 w-4 fill-current" />
              </button>
              <button type="button" aria-label="Next" class="rounded-full p-1 text-white/75 hover:bg-white/10 hover:text-white" @click="nextTrack()">
                <SkipForward class="h-3.5 w-3.5 fill-current" />
              </button>
            </div>

            <div class="hidden items-center gap-1.5 sm:flex">
              <Volume2 class="h-3 w-3 text-white/55" />
              <input
                :value="osState.muted ? 0 : osState.musicVolume"
                type="range"
                min="0"
                max="1"
                step="0.02"
                aria-label="Music volume"
                class="h-1 w-14 cursor-pointer appearance-none rounded-full bg-white/25 accent-white"
                @input="osState.muted = false; setMusicVolume(Number(($event.target as HTMLInputElement).value))"
              />
              <button
                type="button"
                aria-label="Shuffle"
                class="rounded-full p-1 transition-colors"
                :class="osState.musicShuffle ? 'text-[#30d158]' : 'text-white/50 hover:text-white'"
                @click="osState.musicShuffle = !osState.musicShuffle"
              >
                <Shuffle class="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label="Repeat"
                class="rounded-full p-1 transition-colors"
                :class="osState.musicRepeat ? 'text-[#30d158]' : 'text-white/50 hover:text-white'"
                @click="osState.musicRepeat = !osState.musicRepeat"
              >
                <Repeat class="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Progress bar -->
      <div class="group/seek mt-2">
        <div class="relative flex h-2 w-full items-center">
          <div class="h-[3px] w-full overflow-hidden rounded-full bg-white/20">
            <div
              class="h-full rounded-full bg-white/85 transition-all duration-150"
              :style="{ width: `${Math.min(100, (osState.musicProgress / activeTrack.durationSec) * 100)}%` }"
            />
          </div>
          <input
            v-model.number="osState.musicProgress"
            type="range"
            min="0"
            :max="activeTrack.durationSec"
            aria-label="Track progress"
            class="absolute inset-0 h-full w-full cursor-pointer opacity-0 group-hover/seek:opacity-100"
          />
        </div>
        <div class="mt-0.5 flex items-center justify-between text-[9.5px] text-[#ffffffbf] tabular-nums">
          <span>{{ formatTime(osState.musicProgress) }}</span>
          <span>{{ activeTrack.durationLabel }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
