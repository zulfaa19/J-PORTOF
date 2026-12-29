<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

const now = ref(new Date())
let timer: number | null = null

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)
})
onUnmounted(() => {
  if (timer !== null) clearInterval(timer)
})

const secAngle = computed(() => now.value.getSeconds() * 6)
const minAngle = computed(() => now.value.getMinutes() * 6 + now.value.getSeconds() * 0.1)
const hrAngle = computed(() => (now.value.getHours() % 12) * 30 + now.value.getMinutes() * 0.5)

const numerals = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n, i) => {
  const rad = ((i * 30 - 90) * Math.PI) / 180
  return { n, x: 50 + Math.cos(rad) * 34, y: 50 + Math.sin(rad) * 34 }
})
const ticks = Array.from({ length: 60 }, (_, i) => {
  const isMajor = i % 5 === 0
  const rad = ((i * 6 - 90) * Math.PI) / 180
  const r1 = isMajor ? 41.5 : 43.2
  const r2 = 45.8
  return {
    isMajor,
    x1: 50 + Math.cos(rad) * r1,
    y1: 50 + Math.sin(rad) * r1,
    x2: 50 + Math.cos(rad) * r2,
    y2: 50 + Math.sin(rad) * r2,
  }
})
</script>

<template>
  <div class="flex h-full w-full items-center justify-center bg-[#f8f9fc] p-2.5 text-[#1d1d1f] select-none">
    <svg viewBox="0 0 100 100" class="h-full w-full max-h-[172px] max-w-[172px]">
      <circle cx="50" cy="50" r="48" fill="#ffffff" stroke="#e5e7eb" stroke-width="0.6" />
      <g v-for="(t, i) in ticks" :key="i">
        <line
          :x1="t.x1"
          :y1="t.y1"
          :x2="t.x2"
          :y2="t.y2"
          :stroke="t.isMajor ? '#1d1d1f' : '#cbd5e1'"
          :stroke-width="t.isMajor ? 1.1 : 0.6"
          stroke-linecap="round"
        />
      </g>
      <text
        v-for="num in numerals"
        :key="num.n"
        :x="num.x"
        :y="num.y"
        text-anchor="middle"
        dominant-baseline="central"
        font-size="7.4"
        font-weight="600"
        fill="#1d1d1f"
      >
        {{ num.n }}
      </text>
      <text x="50" y="34" text-anchor="middle" font-size="4.4" font-weight="600" fill="#64748b" letter-spacing="0.06em">MLG</text>
      <text x="50" y="67" text-anchor="middle" font-size="4.2" font-weight="500" fill="#94a3b8" letter-spacing="0.08em">WIB</text>

      <!-- Hour hand -->
      <line
        x1="50"
        y1="50"
        x2="50"
        y2="29"
        stroke="#1d1d1f"
        stroke-width="2.5"
        stroke-linecap="round"
        :transform="`rotate(${hrAngle} 50 50)`"
      />
      <!-- Minute hand -->
      <line
        x1="50"
        y1="50"
        x2="50"
        y2="19"
        stroke="#1d1d1f"
        stroke-width="1.8"
        stroke-linecap="round"
        :transform="`rotate(${minAngle} 50 50)`"
      />
      <!-- Second hand -->
      <line
        x1="50"
        y1="56"
        x2="50"
        y2="15"
        stroke="#ff9500"
        stroke-width="0.9"
        stroke-linecap="round"
        :transform="`rotate(${secAngle} 50 50)`"
      />
      <circle cx="50" cy="50" r="2.2" fill="#1d1d1f" />
      <circle cx="50" cy="50" r="1.1" fill="#ff9500" />
    </svg>
  </div>
</template>
