<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { openApp } from '@/stores/osStore'
import { PORTFOLIO } from '@/data/portfolio'
</script>

<template>
  <div class="flex h-full w-full flex-col justify-between overflow-hidden bg-white/[0.85] p-3.5 text-[#1d1d1f] backdrop-blur-2xl select-none">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <img :src="'./macos-icons/folder.png'" alt="" aria-hidden="true" class="h-4 w-4 shrink-0 object-contain" />
        <span class="text-[12.5px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">Pinned Work</span>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-medium text-[#0066cc] transition-colors hover:bg-black/[0.05] hover:text-[#004ea2]"
        @click="openApp('projects', { category: 'all' })"
      >
        <span>All 6</span>
        <ArrowUpRight class="h-3 w-3" />
      </button>
    </div>

    <div class="my-auto flex flex-col divide-y divide-black/[0.06]">
      <button
        v-for="item in PORTFOLIO.pinnedWork"
        :key="item.id"
        type="button"
        class="group/row -mx-1.5 flex items-center justify-between gap-2.5 rounded-[10px] px-1.5 py-2 text-left transition-colors hover:bg-black/[0.04]"
        @click="openApp('projects', { category: item.category })"
      >
        <div class="flex min-w-0 items-center gap-2.5">
          <img
            :src="item.thumb"
            :alt="item.title"
            class="h-8 w-8 shrink-0 rounded-[8px] object-cover ring-1 ring-black/10"
          />
          <div class="min-w-0 leading-tight">
            <div class="truncate text-[12px] font-semibold text-[#1d1d1f]">{{ item.title }}</div>
            <div class="truncate text-[10px] text-[#64748b]">{{ item.subtitle }}</div>
          </div>
        </div>
        <div class="flex shrink-0 items-center gap-1 text-[10.5px] text-[#94a3b8] tabular-nums group-hover/row:text-[#14161b]">
          <span>{{ item.year }}</span>
          <ArrowUpRight class="h-3 w-3" />
        </div>
      </button>
    </div>
  </div>
</template>
