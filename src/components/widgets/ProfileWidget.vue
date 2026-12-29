<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { openApp } from '@/stores/osStore'
import { PORTFOLIO } from '@/data/portfolio'

defineProps<{
  mobile?: boolean
}>()
</script>

<template>
  <!-- Mobile Horizontal Hero Card (exact match to screenshot-390.png) -->
  <div
    v-if="mobile"
    class="relative flex h-[156px] w-full overflow-hidden rounded-[22px] border border-white/[0.16] bg-[#141519]/[0.95] text-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.48)] select-none"
  >
    <div class="relative h-full w-[44%] shrink-0 overflow-hidden bg-[#1c1e24]">
      <img
        :src="PORTFOLIO.profile.photos.about"
        :alt="PORTFOLIO.profile.fullName"
        draggable="false"
        class="h-full w-full object-cover object-top"
      />
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#141519]/90" />
    </div>
    <div class="relative z-10 flex min-w-0 flex-1 flex-col justify-between p-3.5 pl-2.5">
      <div>
        <div class="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#56d364]">
          <span class="h-1.5 w-1.5 rounded-full bg-[#30d158]" />
          <span class="truncate">Open to opportunities</span>
        </div>
        <div class="mt-1.5 truncate text-[15px] font-semibold leading-tight tracking-[-0.02em] text-white">
          {{ PORTFOLIO.profile.shortName }}
        </div>
        <div class="mt-0.5 truncate text-[11px] text-white/60">
          {{ PORTFOLIO.profile.program }}
        </div>
        <div class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-white/50 tabular-nums">
          <span>{{ PORTFOLIO.profile.universityShort }} · Sem {{ PORTFOLIO.profile.semester }}</span>
          <span aria-hidden="true">·</span>
          <span class="text-white/75">IPK {{ PORTFOLIO.profile.gpaShort }}</span>
        </div>
      </div>
      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="flex flex-1 items-center justify-center gap-1 rounded-[10px] bg-white/[0.12] px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-white/[0.2] active:scale-[0.96]"
          @click="openApp('about')"
        >
          <span>Bio</span>
          <ArrowUpRight class="h-3 w-3 opacity-70" />
        </button>
        <a
          :href="PORTFOLIO.socials.linkedin.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex flex-1 items-center justify-center gap-1 rounded-[10px] bg-white/[0.07] px-2.5 py-1.5 text-[11px] font-medium text-white/85 ring-1 ring-white/[0.1] transition-colors hover:bg-white/[0.14] hover:text-white active:scale-[0.96]"
        >
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3 w-3 opacity-70" />
        </a>
      </div>
    </div>
  </div>

  <!-- Desktop Square Portrait Card (exact match to screenshot-1440.png) -->
  <div v-else class="relative flex h-full w-full flex-col justify-end overflow-hidden bg-[#141519]/[0.95] text-white select-none">
    <img
      :src="PORTFOLIO.profile.photos.about"
      :alt="PORTFOLIO.profile.fullName"
      draggable="false"
      class="absolute inset-0 h-full w-full object-cover object-top"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0"
      style="background: linear-gradient(180deg, rgba(12,13,18,0.12) 0%, rgba(12,13,18,0.08) 42%, rgba(12,13,18,0.88) 78%, rgba(10,11,16,0.96) 100%);"
    />

    <div class="absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-[#56d364] ring-1 ring-white/10 backdrop-blur-md">
      <span class="h-1.5 w-1.5 rounded-full bg-[#30d158]" />
      <span>Open</span>
    </div>

    <div class="relative z-10 p-3">
      <div class="truncate text-[14px] font-semibold leading-tight tracking-[-0.02em]">
        {{ PORTFOLIO.profile.shortName }}
      </div>
      <div class="mt-0.5 truncate text-[10.5px] text-white/65">
        Teknologi Pendidikan · UM
      </div>
      <div class="mt-2.5 flex items-center gap-1.5">
        <button
          type="button"
          class="flex flex-1 items-center justify-center gap-1 rounded-[9px] bg-white/[0.14] py-1.5 text-[10.5px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/[0.24]"
          @click="openApp('about')"
        >
          <span>Bio</span>
          <ArrowUpRight class="h-2.5 w-2.5 opacity-75" />
        </button>
        <a
          :href="PORTFOLIO.socials.linkedin.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex flex-1 items-center justify-center gap-1 rounded-[9px] bg-black/45 py-1.5 text-[10.5px] font-medium text-white/85 ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-white/[0.16] hover:text-white"
        >
          <span>LinkedIn</span>
          <ArrowUpRight class="h-2.5 w-2.5 opacity-75" />
        </a>
      </div>
    </div>
  </div>
</template>
