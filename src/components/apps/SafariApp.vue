<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeft, ArrowRight, Bookmark, ExternalLink, Globe, RotateCw } from 'lucide-vue-next'
import { PORTFOLIO } from '@/data/portfolio'
import { openApp } from '@/stores/osStore'

const mode = ref<'classic' | 'bookmarks'>('classic')

const bookmarks = [
  ...PORTFOLIO.projects.ebooks.map((e) => ({ title: e.title, sub: `${e.badge} · Heyzine`, url: e.heyzineUrl })),
  { title: PORTFOLIO.projects.personalColorTraining.title, sub: 'E-Modul Heyzine', url: PORTFOLIO.projects.personalColorTraining.heyzineUrl },
  { title: `Instagram ${PORTFOLIO.socials.instagram.handle}`, sub: 'Sosial Media', url: PORTFOLIO.socials.instagram.url },
  { title: `LinkedIn ${PORTFOLIO.socials.linkedin.handle}`, sub: 'Profil Profesional', url: PORTFOLIO.socials.linkedin.url },
  { title: `KKN IG ${PORTFOLIO.experiences.kkn.instagramHandle}`, sub: 'UM-BBM Desa Maguan', url: PORTFOLIO.experiences.kkn.instagramUrl },
  { title: 'Video Profil Desa Maguan', sub: 'YouTube KKN UM-BBM', url: PORTFOLIO.experiences.kkn.youtubeUrl },
]
</script>

<template>
  <div class="flex h-full w-full flex-col overflow-hidden">
    <!-- Safari Address Toolbar -->
    <div class="flex shrink-0 items-center gap-2 border-b border-black/[0.07] bg-black/[0.03] px-3 py-2 dark:border-white/[0.07] dark:bg-white/[0.03]">
      <div class="hidden items-center gap-1 sm:flex">
        <button type="button" class="rounded p-1 opacity-50 hover:bg-black/10 dark:hover:bg-white/10" aria-label="Back" @click="mode = 'classic'">
          <ArrowLeft class="h-3.5 w-3.5" />
        </button>
        <button type="button" class="rounded p-1 opacity-50 hover:bg-black/10 dark:hover:bg-white/10" aria-label="Forward" @click="mode = 'bookmarks'">
          <ArrowRight class="h-3.5 w-3.5" />
        </button>
      </div>

      <div class="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg bg-black/[0.06] px-3 py-1 text-[12px] dark:bg-white/[0.08]">
        <Globe class="h-3 w-3 shrink-0 opacity-60" />
        <span class="truncate opacity-80">
          {{ mode === 'classic' ? 'isnaini-zulfa.local/portofolio' : 'safari://favorites' }}
        </span>
      </div>

      <div class="flex items-center gap-1">
        <button
          type="button"
          class="rounded-lg px-2 py-1 text-[11px] font-medium transition-colors"
          :class="mode === 'classic' ? 'bg-[#0a84ff] text-white' : 'hover:bg-black/10 dark:hover:bg-white/10'"
          @click="mode = 'classic'"
        >
          Web
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors"
          :class="mode === 'bookmarks' ? 'bg-[#0a84ff] text-white' : 'hover:bg-black/10 dark:hover:bg-white/10'"
          @click="mode = 'bookmarks'"
        >
          <Bookmark class="h-3 w-3" />
          <span class="hidden sm:inline">Bookmarks</span>
        </button>
        <button type="button" class="rounded p-1 opacity-70 hover:bg-black/10 dark:hover:bg-white/10" aria-label="Reload" @click="mode = mode">
          <RotateCw class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <!-- Bookmarks View -->
    <div v-if="mode === 'bookmarks'" class="os-scroll flex-1 overflow-y-auto p-6">
      <div class="mx-auto max-w-[740px]">
        <h2 class="mb-4 text-[18px] font-bold">Bookmarks & Tautan Eksternal</h2>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            v-for="b in bookmarks"
            :key="b.url"
            :href="b.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-3.5 transition-colors hover:border-[#0a84ff] dark:border-white/10 dark:bg-white/[0.04]"
          >
            <div class="min-w-0">
              <div class="truncate text-[12.5px] font-semibold">{{ b.title }}</div>
              <div class="truncate text-[11px] opacity-60">{{ b.sub }}</div>
            </div>
            <ExternalLink class="h-4 w-4 shrink-0 opacity-60" />
          </a>
        </div>
      </div>
    </div>

    <!-- Classic Portfolio Web Preview (uses exact README.md copywriting!) -->
    <div v-else class="os-scroll flex-1 overflow-y-auto bg-[#0b0d14] text-white">
      <section class="relative overflow-hidden px-6 py-14 text-center sm:py-20" style="background: radial-gradient(circle at 50% 20%, rgba(142,91,232,0.45) 0%, rgba(30,58,184,0.35) 45%, #0b0d14 90%);">
        <div class="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
          {{ PORTFOLIO.copywriting.heroPeriod }}
        </div>
        <h1 class="mt-2 text-[40px] font-bold tracking-[-0.04em] sm:text-[64px]">
          {{ PORTFOLIO.copywriting.heroTitle }}
        </h1>
        <p class="mx-auto mt-3 max-w-[520px] text-[14px] text-white/80 sm:text-[16px]">
          {{ PORTFOLIO.copywriting.heroSubtitle }}
        </p>
        <div class="mt-6 text-[12px] font-medium text-white/65">
          {{ PORTFOLIO.profile.fullName }} · {{ PORTFOLIO.profile.program }} · {{ PORTFOLIO.profile.university }}
        </div>
      </section>

      <!-- Marquee Strip -->
      <div class="overflow-hidden border-y border-white/10 bg-white/[0.04] py-2.5">
        <div class="marquee-track flex w-max gap-8 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.18em] text-white/70">
          <span v-for="i in 8" :key="i">{{ PORTFOLIO.copywriting.marqueeText }} &nbsp;•&nbsp;</span>
        </div>
      </div>

      <section class="mx-auto max-w-[740px] px-6 py-12 text-center">
        <h2 class="text-[28px] font-bold tracking-[-0.03em] sm:text-[34px]">{{ PORTFOLIO.copywriting.teaserHeading }}</h2>
        <p class="mx-auto mt-3 max-w-[580px] text-[13.5px] leading-relaxed text-white/75">
          {{ PORTFOLIO.copywriting.teaserCopy }}
        </p>
        <button
          type="button"
          class="mt-6 rounded-full bg-white px-6 py-2.5 text-[13px] font-semibold text-[#111216] transition-transform hover:scale-105 active:scale-95"
          @click="openApp('projects', { category: 'all' })"
        >
          {{ PORTFOLIO.copywriting.teaserCta }}
        </button>
      </section>

      <footer class="border-t border-white/10 bg-black/40 px-6 py-10 text-center">
        <h3 class="text-[20px] font-bold">{{ PORTFOLIO.copywriting.footerHeading }}</h3>
        <p class="mx-auto mt-2 max-w-[560px] text-[12.5px] leading-relaxed text-white/70">
          {{ PORTFOLIO.copywriting.footerCopy }}
        </p>
      </footer>
    </div>
  </div>
</template>
