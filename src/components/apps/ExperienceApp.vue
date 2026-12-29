<script setup lang="ts">
import { computed, ref } from 'vue'
import { Award, Camera, ExternalLink, Instagram, Play } from 'lucide-vue-next'
import { PORTFOLIO } from '@/data/portfolio'
import { openLightbox, osState } from '@/stores/osStore'

const collegeFilter = ref<'all' | 'cert' | 'photo'>('all')
const filteredCollege = computed(() => {
  if (collegeFilter.value === 'all') return PORTFOLIO.experiences.collegeExperience.highlights
  return PORTFOLIO.experiences.collegeExperience.highlights.filter((h) => h.type === collegeFilter.value)
})
</script>

<template>
  <div class="flex h-full w-full flex-col overflow-hidden">
    <!-- Top Segmented Tabs -->
    <div class="flex items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.07]">
      <div class="inline-flex rounded-lg bg-black/[0.06] p-0.5 text-[12px] font-medium dark:bg-white/[0.08]">
        <button
          type="button"
          class="rounded-md px-3 py-1 transition-colors"
          :class="osState.experienceTab === 'kkn' ? 'bg-white text-black shadow-sm dark:bg-white/20 dark:text-white' : 'opacity-70 hover:opacity-100'"
          @click="osState.experienceTab = 'kkn'"
        >
          KKN UM-BBM
        </button>
        <button
          type="button"
          class="rounded-md px-3 py-1 transition-colors"
          :class="osState.experienceTab === 'college' ? 'bg-white text-black shadow-sm dark:bg-white/20 dark:text-white' : 'opacity-70 hover:opacity-100'"
          @click="osState.experienceTab = 'college'"
        >
          Kuliah & Organisasi
        </button>
      </div>
    </div>

    <div class="os-scroll flex-1 overflow-y-auto p-5">
      <!-- KKN UM-BBM -->
      <div v-if="osState.experienceTab === 'kkn'" class="mx-auto max-w-[780px] space-y-5">
        <div class="relative overflow-hidden rounded-2xl border border-white/15 bg-black">
          <img
            :src="PORTFOLIO.experiences.kkn.collageBackground"
            alt="Kolase KKN UM-BBM"
            class="h-52 w-full object-cover opacity-55 sm:h-60"
          />
          <div class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 text-white">
            <span class="self-start rounded-full bg-emerald-500/80 px-2.5 py-0.5 text-[10px] font-semibold">
              {{ PORTFOLIO.experiences.kkn.idCardRole }}
            </span>
            <h2 class="mt-1.5 text-[20px] font-bold">{{ PORTFOLIO.experiences.kkn.title }}</h2>
            <p class="text-[12px] text-white/75">Desa Maguan · Staf Publikasi & Dokumentasi (PDD)</p>
          </div>
        </div>

        <p class="rounded-2xl border border-black/10 bg-white p-4 text-[13px] leading-relaxed dark:border-white/10 dark:bg-white/[0.04]">
          {{ PORTFOLIO.experiences.kkn.description }}
        </p>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <button
            type="button"
            class="overflow-hidden rounded-2xl border border-black/10 bg-white text-left dark:border-white/10 dark:bg-white/[0.04]"
            @click="openLightbox({ title: `${PORTFOLIO.experiences.kkn.idCardName} — ID Card KKN`, image: PORTFOLIO.experiences.kkn.idCardPhoto })"
          >
            <img :src="PORTFOLIO.experiences.kkn.idCardPhoto" alt="ID Card KKN" class="h-44 w-full object-cover" />
            <div class="p-2.5 text-[12px] font-semibold">ID Card {{ PORTFOLIO.experiences.kkn.idCardName }}</div>
          </button>

          <button
            type="button"
            class="overflow-hidden rounded-2xl border border-black/10 bg-white text-left dark:border-white/10 dark:bg-white/[0.04]"
            @click="openLightbox({ title: `Instagram ${PORTFOLIO.experiences.kkn.instagramHandle}`, image: PORTFOLIO.experiences.kkn.phoneMockup, url: PORTFOLIO.experiences.kkn.instagramUrl, buttonText: 'Buka Instagram' })"
          >
            <img :src="PORTFOLIO.experiences.kkn.phoneMockup" alt="Mockup Instagram KKN" class="h-44 w-full object-cover" />
            <div class="flex items-center justify-between p-2.5 text-[12px] font-semibold">
              <span>{{ PORTFOLIO.experiences.kkn.instagramHandle }}</span>
              <Instagram class="h-3.5 w-3.5 text-pink-500" />
            </div>
          </button>

          <a
            :href="PORTFOLIO.experiences.kkn.youtubeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-br from-rose-600 to-red-800 p-4 text-white transition-transform hover:scale-[1.02]"
          >
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <Play class="ml-0.5 h-6 w-6 fill-current" />
            </div>
            <div>
              <div class="text-[13px] font-bold">Video Profil Desa Maguan</div>
              <div class="mt-1 inline-flex items-center gap-1 text-[11px] text-white/85">
                <span>Tonton di YouTube</span>
                <ExternalLink class="h-3 w-3" />
              </div>
            </div>
          </a>
        </div>

        <div class="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <h3 class="mb-3 text-[13.5px] font-bold">12 Highlight Kegiatan KKN</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="(item, idx) in PORTFOLIO.experiences.kkn.highlights"
              :key="item"
              class="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11.5px] font-medium text-emerald-700 dark:text-emerald-200"
            >
              {{ idx + 1 }}. {{ item }}
            </span>
          </div>
        </div>
      </div>

      <!-- College & Organization -->
      <div v-else class="mx-auto max-w-[780px] space-y-5">
        <div class="overflow-hidden rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-white/[0.04]">
          <button
            type="button"
            class="w-full"
            @click="openLightbox({ title: PORTFOLIO.experiences.collegeExperience.organization, image: PORTFOLIO.experiences.collegeExperience.collageImage })"
          >
            <img
              :src="PORTFOLIO.experiences.collegeExperience.collageImage"
              alt="Kolase Pengalaman Kuliah"
              class="h-56 w-full object-cover sm:h-64"
            />
          </button>
          <div class="p-4">
            <h2 class="text-[16px] font-bold">{{ PORTFOLIO.experiences.collegeExperience.organization }}</h2>
            <p class="mt-1 text-[12px] opacity-70">Dokumentasi kegiatan departemen, fakultas, kepanitiaan, dan sertifikat.</p>
          </div>
        </div>

        <div class="flex items-center justify-between gap-2">
          <h3 class="text-[13.5px] font-bold">12 Highlight Kegiatan & Sertifikat</h3>
          <div class="inline-flex rounded-lg bg-black/[0.06] p-0.5 text-[11px] font-medium dark:bg-white/[0.08]">
            <button type="button" class="rounded px-2 py-0.5" :class="collegeFilter === 'all' && 'bg-white text-black dark:bg-white/20 dark:text-white'" @click="collegeFilter = 'all'">Semua</button>
            <button type="button" class="rounded px-2 py-0.5" :class="collegeFilter === 'cert' && 'bg-white text-black dark:bg-white/20 dark:text-white'" @click="collegeFilter = 'cert'">Sertifikat</button>
            <button type="button" class="rounded px-2 py-0.5" :class="collegeFilter === 'photo' && 'bg-white text-black dark:bg-white/20 dark:text-white'" @click="collegeFilter = 'photo'">Foto</button>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div
            v-for="item in filteredCollege"
            :key="item.label"
            class="flex items-center gap-3 rounded-xl border border-black/10 bg-white p-3 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
              :class="item.type === 'cert' ? 'bg-amber-500/15 text-amber-500' : 'bg-sky-500/15 text-sky-500'"
            >
              <Award v-if="item.type === 'cert'" class="h-4 w-4" />
              <Camera v-else class="h-4 w-4" />
            </span>
            <div class="min-w-0">
              <div class="truncate text-[12px] font-semibold">{{ item.label }}</div>
              <div class="text-[10.5px] opacity-55">{{ item.type === 'cert' ? 'Sertifikat' : 'Dokumentasi Foto' }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
