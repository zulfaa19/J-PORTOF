<script setup lang="ts">
import { computed, ref } from 'vue'
import { MoreHorizontal, RefreshCw } from 'lucide-vue-next'
import { dismissQuickStart, osState } from '@/stores/osStore'

const hours = [
  { label: 'Now', tempC: 26, cond: 'Drizzle', hum: '78%', wind: '9 km/h' },
  { label: '5PM', tempC: 25, cond: 'Drizzle', hum: '82%', wind: '11 km/h' },
  { label: '6PM', tempC: 24, cond: 'Cloudy', hum: '84%', wind: '8 km/h' },
  { label: '7PM', tempC: 23, cond: 'Cloudy', hum: '86%', wind: '6 km/h' },
]

const uid = Math.random().toString(36).slice(2, 8)
const spinning = ref(false)
const activeHour = computed(() => hours[osState.weatherHourIndex] ?? hours[0])

function fmt(c: number): number {
  return osState.weatherUnit === 'C' ? c : Math.round((c * 9) / 5 + 32)
}

function toggleUnit() {
  osState.weatherUnit = osState.weatherUnit === 'C' ? 'F' : 'C'
}

function cycleGlass() {
  const order: ('Auto' | 'Clear' | 'Frosted')[] = ['Auto', 'Clear', 'Frosted']
  const next = order[(order.indexOf(osState.weatherGlass) + 1) % order.length]
  osState.weatherGlass = next
}

function refreshWeather() {
  spinning.value = true
  window.setTimeout(() => {
    spinning.value = false
  }, 600)
}

function toggleMenu() {
  const next = !osState.weatherMenuOpen
  osState.weatherMenuOpen = next
  if (next) dismissQuickStart()
}

const glassOverlayStyle = computed(() => {
  if (osState.weatherGlass === 'Clear') {
    return 'background: linear-gradient(155deg, rgba(16, 22, 38, 0.16) 0%, rgba(16, 22, 38, 0.08) 100%);'
  }
  if (osState.weatherGlass === 'Frosted') {
    return 'background: linear-gradient(155deg, rgba(16, 22, 38, 0.58) 0%, rgba(14, 20, 36, 0.48) 100%);'
  }
  return 'background: linear-gradient(155deg, rgba(16, 22, 38, 0.42) 0%, rgba(16, 22, 38, 0.22) 52%, rgba(14, 20, 36, 0.34) 100%);'
})
</script>

<template>
  <div class="relative flex h-full w-full flex-col justify-between overflow-hidden text-white select-none">
    <!-- Glass layers -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0" :style="glassOverlayStyle" />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0"
      style="background: radial-gradient(78% 64% at 18% 96%, rgba(127, 168, 240, 0.24) 0%, transparent 72%), radial-gradient(74% 62% at 86% 18%, rgba(142, 91, 232, 0.24) 0%, transparent 72%);"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0"
      style="background: linear-gradient(132deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 34%, transparent 58%, rgba(255, 255, 255, 0.06) 100%);"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-4 top-0 h-px"
      style="background: linear-gradient(90deg, transparent 0%, rgba(226, 206, 255, 0.42) 50%, transparent 100%);"
    />

    <div class="relative z-10 flex h-full w-full flex-col justify-between px-2.5 pb-2 pt-2.5">
      <!-- Header -->
      <div class="relative flex items-center justify-between">
        <div aria-hidden="true" class="flex items-center gap-1.5">
          <span class="h-[6.5px] w-[6.5px] rounded-full bg-white/35 ring-1 ring-white/15" />
          <span class="h-[6.5px] w-[6.5px] rounded-full bg-white/25 ring-1 ring-white/10" />
        </div>

        <div class="relative flex items-center">
          <button
            type="button"
            aria-label="Weather widget options"
            :aria-expanded="osState.weatherMenuOpen"
            title="Weather options"
            class="flex h-5 items-center justify-center rounded-full bg-transparent px-1 text-white/65 transition-colors hover:bg-white/15 hover:text-white"
            @click.stop="toggleMenu"
          >
            <MoreHorizontal class="h-3.5 w-3.5" />
          </button>

          <!-- Options Dropdown (matches states/state-1.png & states-390/state-1.png) -->
          <div
            v-if="osState.weatherMenuOpen"
            role="menu"
            data-no-drag="true"
            class="absolute right-0 top-6 z-40 w-[148px] rounded-[12px] border border-white/15 bg-[#191b24]/[0.94] p-1 text-[11px] text-white shadow-[0_18px_36px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
            @click.stop
          >
            <button
              role="menuitem"
              type="button"
              class="flex w-full items-center justify-between rounded-[7px] px-2 py-1.5 hover:bg-white/10"
              @click="toggleUnit"
            >
              <span>Unit</span>
              <span class="font-medium text-white/65">{{ osState.weatherUnit === 'C' ? '°C → °F' : '°F → °C' }}</span>
            </button>
            <button
              role="menuitem"
              type="button"
              class="flex w-full items-center justify-between rounded-[7px] px-2 py-1.5 hover:bg-white/10"
              @click="cycleGlass"
            >
              <span>Glass</span>
              <span class="font-medium text-white/65">{{ osState.weatherGlass }}</span>
            </button>
            <button
              role="menuitem"
              type="button"
              class="flex w-full items-center justify-between rounded-[7px] px-2 py-1.5 hover:bg-white/10"
              @click="osState.weatherDetails = !osState.weatherDetails"
            >
              <span>Details</span>
              <span class="font-medium text-white/65">{{ osState.weatherDetails ? 'On' : 'Off' }}</span>
            </button>
            <div class="my-1 h-px bg-white/10" />
            <button
              role="menuitem"
              type="button"
              class="flex w-full items-center justify-between rounded-[7px] px-2 py-1.5 hover:bg-white/10"
              @click="refreshWeather"
            >
              <span>Refresh</span>
              <RefreshCw class="h-3 w-3 text-white/70" :class="spinning && 'animate-spin'" />
            </button>
          </div>
        </div>
      </div>

      <!-- Temperature & Cloud SVG -->
      <div class="my-auto flex flex-col items-center justify-center">
        <div class="flex w-full items-center justify-center gap-2">
          <button
            type="button"
            :title="`Switch to °${osState.weatherUnit === 'C' ? 'F' : 'C'}`"
            class="inline-flex items-start rounded-lg leading-none tracking-[-0.04em] text-[#f8fafc] tabular-nums hover:opacity-85"
            style="font-size: 42px; text-shadow: rgba(0, 0, 0, 0.28) 0px 2px 16px;"
            @click="toggleUnit"
          >
            <span class="font-normal">{{ fmt(activeHour.tempC) }}</span>
            <span class="ml-[1px] mt-[2px] text-[26px] font-light text-white/90">°</span>
          </button>

          <svg width="47" height="40" viewBox="0 0 84 72" fill="none" aria-hidden="true" class="shrink-0 overflow-visible">
            <defs>
              <radialGradient :id="`w-cloud-${uid}`" cx="36%" cy="20%" r="78%">
                <stop offset="0%" stop-color="#e2e8f0" />
                <stop offset="56%" stop-color="#94a3b8" />
                <stop offset="100%" stop-color="#475569" />
              </radialGradient>
              <linearGradient :id="`w-drop-${uid}`" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#bae6fd" />
                <stop offset="100%" stop-color="#38bdf8" />
              </linearGradient>
            </defs>
            <path
              d="M20 47H57C63.6 47 69 41.9 69 35.6C69 29.7 64.4 24.9 58.5 24.3C56.6 16.2 49.3 10.1 40.5 10.1C30.8 10.1 22.9 17.4 22 26.8C16 27.5 11.4 32.4 11.4 38.4C11.4 43.2 15.6 47 20 47Z"
              :fill="`url(#w-cloud-${uid})`"
              stroke="rgba(255,255,255,0.34)"
              stroke-width="0.9"
            />
            <path d="M27.5 52C27.5 52 24 57.3 24 59.6C24 61.5 25.6 63 27.5 63C29.4 63 31 61.5 31 59.6C31 57.3 27.5 52 27.5 52Z" :fill="`url(#w-drop-${uid})`" />
            <path d="M41.5 54C41.5 54 38 59.3 38 61.6C38 63.5 39.6 65 41.5 65C43.4 65 45 63.5 45 61.6C45 59.3 41.5 54 41.5 54Z" :fill="`url(#w-drop-${uid})`" />
          </svg>
        </div>

        <div class="mt-1 flex max-w-full items-center justify-center gap-1.5 text-[11px] font-medium text-white/90">
          <span class="truncate">{{ activeHour.cond }}</span>
          <span aria-hidden="true" class="text-white/45">•</span>
          <span class="truncate font-normal text-[#ffffffbf]">Malang</span>
        </div>

        <div v-if="osState.weatherDetails" class="mt-1 flex items-center gap-2 text-[9px] text-white/70 tabular-nums">
          <span>Hum {{ activeHour.hum }}</span>
          <span>•</span>
          <span>{{ activeHour.wind }}</span>
        </div>
      </div>

      <!-- Hourly Pills -->
      <div class="w-full">
        <div aria-hidden="true" class="mb-1.5 h-px w-full bg-gradient-to-r from-white/0 via-white/20 to-white/0" />
        <div class="grid grid-cols-4 gap-0.5">
          <button
            v-for="(h, i) in hours"
            :key="h.label"
            type="button"
            :aria-pressed="osState.weatherHourIndex === i"
            class="flex flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1 transition-all"
            :class="
              osState.weatherHourIndex === i
                ? 'bg-white/[0.16] ring-1 ring-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.34)]'
                : 'hover:bg-white/[0.08]'
            "
            @click="osState.weatherHourIndex = i"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="shrink-0">
              <path
                d="M6.4 14.8H16.8C18.6 14.8 20.1 13.4 20.1 11.6C20.1 10 18.8 8.6 17.2 8.4C16.6 6.2 14.6 4.6 12.2 4.6C9.5 4.6 7.3 6.6 7.1 9.2C5.5 9.5 4.3 10.8 4.3 12.4C4.3 13.8 5.2 14.8 6.4 14.8Z"
                fill="#cbd5e1"
              />
              <line x1="8.6" y1="17" x2="7.5" y2="20" stroke="#7dd3fc" stroke-width="1.6" stroke-linecap="round" />
              <line x1="12.6" y1="17.4" x2="11.5" y2="20.4" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round" />
            </svg>
            <div class="flex flex-col items-center gap-[1px] leading-tight tabular-nums">
              <span class="text-[8.5px]" :class="osState.weatherHourIndex === i ? 'text-white/90' : 'text-[#ffffffbf]'">{{ h.label }}</span>
              <span class="text-[9.5px] font-medium text-white">{{ fmt(h.tempC) }}°</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
