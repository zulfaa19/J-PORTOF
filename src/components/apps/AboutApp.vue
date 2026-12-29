<script setup lang="ts">
import { ref } from 'vue'
import { Award, GraduationCap, Instagram, Linkedin, Mail } from 'lucide-vue-next'
import { PORTFOLIO } from '@/data/portfolio'

const tab = ref<'profile' | 'skills' | 'tools'>('profile')
</script>

<template>
  <div class="flex h-full w-full flex-col overflow-hidden">
    <!-- Top Tabs -->
    <div class="flex items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.07]">
      <div class="inline-flex rounded-lg bg-black/[0.06] p-0.5 text-[12px] font-medium dark:bg-white/[0.08]">
        <button
          type="button"
          class="rounded-md px-3 py-1 transition-colors"
          :class="tab === 'profile' ? 'bg-white text-black shadow-sm dark:bg-white/20 dark:text-white' : 'opacity-70 hover:opacity-100'"
          @click="tab = 'profile'"
        >
          Profil
        </button>
        <button
          type="button"
          class="rounded-md px-3 py-1 transition-colors"
          :class="tab === 'skills' ? 'bg-white text-black shadow-sm dark:bg-white/20 dark:text-white' : 'opacity-70 hover:opacity-100'"
          @click="tab = 'skills'"
        >
          Skills (20)
        </button>
        <button
          type="button"
          class="rounded-md px-3 py-1 transition-colors"
          :class="tab === 'tools' ? 'bg-white text-black shadow-sm dark:bg-white/20 dark:text-white' : 'opacity-70 hover:opacity-100'"
          @click="tab = 'tools'"
        >
          Tools
        </button>
      </div>
      <span class="hidden text-[11px] opacity-55 sm:inline">{{ PORTFOLIO.profile.university }}</span>
    </div>

    <div class="os-scroll flex-1 overflow-y-auto p-5">
      <!-- Profile Tab -->
      <div v-if="tab === 'profile'" class="mx-auto max-w-[720px] space-y-5">
        <div class="flex flex-col items-center gap-5 rounded-2xl border border-black/10 bg-black/[0.025] p-5 dark:border-white/10 dark:bg-white/[0.035] sm:flex-row">
          <img
            :src="PORTFOLIO.profile.photos.about"
            :alt="PORTFOLIO.profile.fullName"
            class="h-36 w-36 shrink-0 rounded-2xl object-cover object-top shadow-lg ring-1 ring-white/15"
          />
          <div class="text-center sm:text-left">
            <h2 class="text-[20px] font-bold tracking-[-0.02em]">{{ PORTFOLIO.profile.fullName }}</h2>
            <p class="mt-0.5 text-[13px] opacity-75">
              {{ PORTFOLIO.profile.program }} · {{ PORTFOLIO.profile.university }}
            </p>
            <div class="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span class="inline-flex items-center gap-1.5 rounded-full bg-[#0a84ff]/15 px-3 py-1 text-[11px] font-semibold text-[#0a84ff]">
                <GraduationCap class="h-3.5 w-3.5" />
                Semester {{ PORTFOLIO.profile.semester }} · IPK {{ PORTFOLIO.profile.gpa }}
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <Award class="h-3.5 w-3.5" />
                HMD TEP ({{ PORTFOLIO.profile.organizationPeriods }})
              </span>
            </div>
          </div>
        </div>

        <div class="space-y-3 rounded-2xl border border-black/10 bg-white p-5 text-[13px] leading-relaxed dark:border-white/10 dark:bg-white/[0.04]">
          <h3 class="text-[14px] font-bold">Tentang Saya</h3>
          <p v-for="(para, i) in PORTFOLIO.about" :key="i" class="opacity-85">{{ para }}</p>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <a
            :href="PORTFOLIO.socials.instagram.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-2.5 rounded-xl border border-black/10 bg-white p-3 text-[12px] font-medium transition-colors hover:border-pink-400/60 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <Instagram class="h-4 w-4 text-pink-500" />
            <div class="min-w-0">
              <div class="text-[10px] opacity-55">Instagram</div>
              <div class="truncate">{{ PORTFOLIO.socials.instagram.handle }}</div>
            </div>
          </a>
          <a
            :href="PORTFOLIO.socials.linkedin.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-2.5 rounded-xl border border-black/10 bg-white p-3 text-[12px] font-medium transition-colors hover:border-sky-400/60 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <Linkedin class="h-4 w-4 text-sky-500" />
            <div class="min-w-0">
              <div class="text-[10px] opacity-55">LinkedIn</div>
              <div class="truncate">{{ PORTFOLIO.socials.linkedin.handle }}</div>
            </div>
          </a>
          <a
            :href="PORTFOLIO.socials.email.url"
            class="flex items-center gap-2.5 rounded-xl border border-black/10 bg-white p-3 text-[12px] font-medium transition-colors hover:border-emerald-400/60 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <Mail class="h-4 w-4 text-emerald-500" />
            <div class="min-w-0">
              <div class="text-[10px] opacity-55">Email</div>
              <div class="truncate">{{ PORTFOLIO.socials.email.address }}</div>
            </div>
          </a>
        </div>
      </div>

      <!-- Skills Tab -->
      <div v-else-if="tab === 'skills'" class="mx-auto max-w-[740px] space-y-5">
        <div class="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
          <img
            :src="PORTFOLIO.profile.photos.skills"
            alt="Skills & Teknik Isnaini Zulfa"
            class="h-48 w-full object-cover object-top sm:h-56"
          />
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 class="mb-3 text-[13.5px] font-bold">Soft Skills ({{ PORTFOLIO.skills.soft.length }})</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="s in PORTFOLIO.skills.soft"
                :key="s"
                class="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[11.5px] font-medium text-indigo-700 dark:text-indigo-200"
              >
                {{ s }}
              </span>
            </div>
          </div>
          <div class="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 class="mb-3 text-[13.5px] font-bold">Hard Skills ({{ PORTFOLIO.skills.hard.length }})</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="h in PORTFOLIO.skills.hard"
                :key="h"
                class="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11.5px] font-medium text-emerald-700 dark:text-emerald-200"
              >
                {{ h }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Tools Tab -->
      <div v-else class="mx-auto max-w-[740px] space-y-5">
        <div class="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <h3 class="mb-3 text-[13.5px] font-bold">Creative Production</h3>
          <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div
              v-for="t in PORTFOLIO.tools.creativeProduction"
              :key="t.name"
              class="flex items-center gap-2.5 rounded-xl border border-black/[0.06] bg-black/[0.025] p-2.5 dark:border-white/[0.08] dark:bg-white/[0.04]"
            >
              <img v-if="t.icon" :src="t.icon" :alt="t.name" class="h-7 w-7 shrink-0 rounded-md object-contain" />
              <span v-else class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-500 text-[10px] font-bold text-white">
                {{ t.name.slice(0, 2).toUpperCase() }}
              </span>
              <span class="truncate text-[11.5px] font-medium">{{ t.name }}</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 class="mb-3 text-[13.5px] font-bold">Data Analysis & Research</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="t in PORTFOLIO.tools.dataAnalysisAndResearch"
                :key="t.name"
                class="rounded-lg bg-black/[0.06] px-2.5 py-1.5 text-[11.5px] font-medium dark:bg-white/[0.08]"
              >
                {{ t.name }}
              </span>
            </div>
          </div>
          <div class="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 class="mb-3 text-[13.5px] font-bold">Office & Productivity</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="t in PORTFOLIO.tools.officeAndProductivity"
                :key="t.name"
                class="rounded-lg bg-black/[0.06] px-2.5 py-1.5 text-[11.5px] font-medium dark:bg-white/[0.08]"
              >
                {{ t.name }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
