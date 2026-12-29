<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { PORTFOLIO } from '@/data/portfolio'

const range = ref<'6M' | '1Y'>('6M')

const cols = computed(() => {
  // Deterministic creative journey contribution grid (16 columns x 7 rows = 112 cells)
  const result: { label: string; count: number; level: number }[][] = []
  const months = range.value === '6M' ? ['Sep', 'Oct', 'Nov', 'Dec'] : ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov']
  for (let c = 0; c < 16; c++) {
    const col: { label: string; count: number; level: number }[] = []
    const mName = months[Math.min(months.length - 1, Math.floor((c / 16) * months.length))]
    for (let r = 0; r < 7; r++) {
      const seed = (c * 17 + r * 31 + (range.value === '1Y' ? 11 : 3)) % 23
      const level = seed < 7 ? 0 : seed < 19 ? 1 : seed < 21 ? 2 : seed === 21 ? 3 : 4
      const count = level === 0 ? 0 : level * 2 + (seed % 3)
      col.push({ label: `${mName} ${c + 1 + r}: ${count} aktivitas`, count, level })
    }
    result.push(col)
  }
  // Ensure recent streak highlight in last column
  result[15][4] = { label: 'Dec 27: 6 karya', count: 6, level: 2 }
  result[15][5] = { label: 'Dec 28: 9 karya', count: 9, level: 3 }
  result[15][6] = { label: 'Dec 29: 12 karya', count: 12, level: 4 }
  return result
})

function cellClass(level: number): string {
  if (level === 0) return 'bg-white/[0.06]'
  if (level === 1) return 'bg-[#0e4429]'
  if (level === 2) return 'bg-[#006d32]'
  if (level === 3) return 'bg-[#26a641]'
  return 'bg-[#39d353]'
}
</script>

<template>
  <div class="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0d1117]/[0.95] text-[#f0f6fc] select-none">
    <div aria-hidden="true" class="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

    <div class="relative z-10 flex h-full w-full flex-col justify-between p-3 sm:p-3.5">
      <!-- Top Row -->
      <div class="flex items-center justify-between gap-2">
        <a
          :href="PORTFOLIO.socials.instagram.url"
          target="_blank"
          rel="noopener noreferrer"
          class="group/gh inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-[#8b949e] transition-[color,transform] duration-150 hover:text-white"
          :title="`Open ${PORTFOLIO.socials.instagram.handle}`"
        >
          <span class="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-[8px] font-bold text-white">
            IZ
          </span>
          <span class="truncate">@isnainizulfa</span>
          <ArrowUpRight class="h-2.5 w-2.5 shrink-0 opacity-0 transition-opacity group-hover/gh:opacity-80" />
        </a>

        <div
          role="group"
          aria-label="Contribution range"
          class="relative inline-flex shrink-0 items-center gap-[1px] rounded-full bg-white/[0.06] p-[1px] ring-1 ring-white/[0.08]"
        >
          <button
            type="button"
            :aria-pressed="range === '6M'"
            class="relative z-10 rounded-full px-2 py-[3px] text-[9.5px] font-semibold leading-none transition-colors"
            :class="range === '6M' ? 'bg-white/[0.16] text-white ring-1 ring-white/[0.12]' : 'text-[#7d8590] hover:text-[#c9d1d9]'"
            @click="range = '6M'"
          >
            6M
          </button>
          <button
            type="button"
            :aria-pressed="range === '1Y'"
            class="relative z-10 rounded-full px-2 py-[3px] text-[9.5px] font-semibold leading-none transition-colors"
            :class="range === '1Y' ? 'bg-white/[0.16] text-white ring-1 ring-white/[0.12]' : 'text-[#7d8590] hover:text-[#c9d1d9]'"
            @click="range = '1Y'"
          >
            1Y
          </button>
        </div>
      </div>

      <!-- Metric Row -->
      <div class="flex items-baseline justify-between gap-2 pt-0.5">
        <div class="flex min-w-0 items-baseline gap-1.5">
          <span class="inline-block text-[24px] font-semibold tracking-[-0.04em] text-white tabular-nums">
            {{ range === '6M' ? '46' : '64' }}
          </span>
          <span class="truncate text-[10px] font-normal text-[#6e7681]">
            {{ range === '6M' ? 'in 6 mo' : 'assets' }}
          </span>
        </div>
        <span class="shrink-0 text-[10px] font-medium text-[#56d364] tabular-nums">12d streak</span>
      </div>

      <!-- Heatmap Grid -->
      <div class="relative my-auto flex w-full flex-1 flex-col justify-center gap-1 py-1">
        <div class="flex items-center justify-between text-[8.5px] font-medium text-[#6e7681]">
          <span>Sep</span>
          <span>Oct</span>
          <span>Nov</span>
          <span>Dec</span>
        </div>
        <div class="grid w-full" style="grid-template-columns: repeat(16, minmax(0px, 1fr)); gap: 2px;">
          <div v-for="(col, ci) in cols" :key="ci" class="flex flex-col" style="gap: 2px;">
            <button
              v-for="(cell, ri) in col"
              :key="ri"
              type="button"
              :aria-label="cell.label"
              :title="cell.label"
              class="aspect-square w-full rounded-[2px] transition-transform duration-100 hover:scale-125 hover:brightness-125"
              :class="cellClass(cell.level)"
            />
          </div>
        </div>
      </div>

      <!-- Legend Row -->
      <div class="flex items-center justify-between text-[8.5px] text-[#6e7681]">
        <span class="truncate">{{ range === '6M' ? 'Sep–Dec' : '2024–2026' }}</span>
        <div class="flex items-center gap-[3px]">
          <span>Less</span>
          <span class="h-[6px] w-[6px] rounded-[1.5px] bg-white/[0.06]" />
          <span class="h-[6px] w-[6px] rounded-[1.5px] bg-[#0e4429]" />
          <span class="h-[6px] w-[6px] rounded-[1.5px] bg-[#006d32]" />
          <span class="h-[6px] w-[6px] rounded-[1.5px] bg-[#26a641]" />
          <span class="h-[6px] w-[6px] rounded-[1.5px] bg-[#39d353]" />
          <span>More</span>
        </div>
      </div>
    </div>
  </div>
</template>
