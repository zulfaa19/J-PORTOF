<script setup lang="ts">
import { computed, ref } from 'vue'
import { FileCode2, FileJson, FileText } from 'lucide-vue-next'
import { PORTFOLIO } from '@/data/portfolio'

const file = ref<'json' | 'skills' | 'tools' | 'readme'>('json')

const files = [
  { id: 'json' as const, label: 'portfolio-data.json', icon: FileJson },
  { id: 'skills' as const, label: 'skills.ts', icon: FileCode2 },
  { id: 'tools' as const, label: 'tools.ts', icon: FileCode2 },
  { id: 'readme' as const, label: 'README.md', icon: FileText },
]

const content = computed(() => {
  if (file.value === 'json') {
    return JSON.stringify(
      {
        profile: PORTFOLIO.profile,
        socials: PORTFOLIO.socials,
        skills: PORTFOLIO.skills,
        digitalProjects: PORTFOLIO.projects.digitalProjects.map((p) => p.label),
        ebooks: PORTFOLIO.projects.ebooks.map((e) => ({ title: e.title, url: e.heyzineUrl })),
      },
      null,
      2
    )
  }
  if (file.value === 'skills') {
    return `export const softSkills = ${JSON.stringify(PORTFOLIO.skills.soft, null, 2)};\n\nexport const hardSkills = ${JSON.stringify(PORTFOLIO.skills.hard, null, 2)};`
  }
  if (file.value === 'tools') {
    return `export const tools = ${JSON.stringify(PORTFOLIO.tools, null, 2)};`
  }
  return `# ${PORTFOLIO.profile.fullName}\n\n${PORTFOLIO.profile.program} — ${PORTFOLIO.profile.university}\nSemester ${PORTFOLIO.profile.semester} | IPK ${PORTFOLIO.profile.gpa}\n\n## Tentang Saya\n${PORTFOLIO.about.join('\n\n')}\n\n## Kontak\n- Instagram: ${PORTFOLIO.socials.instagram.handle}\n- LinkedIn: ${PORTFOLIO.socials.linkedin.handle}\n- Email: ${PORTFOLIO.socials.email.address}`
})
</script>

<template>
  <div class="flex h-full w-full overflow-hidden bg-[#1e1e2e] font-mono text-[12px] text-[#cdd6f4]">
    <aside class="w-[155px] shrink-0 border-r border-white/10 bg-[#181825] p-2 sm:w-[200px]">
      <div class="px-2 pb-2 text-[10px] font-bold uppercase tracking-wider text-white/40">Explorer</div>
      <button
        v-for="f in files"
        :key="f.id"
        type="button"
        class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px]"
        :class="file === f.id ? 'bg-[#313244] text-white' : 'text-white/65 hover:bg-white/5'"
        @click="file = f.id"
      >
        <component :is="f.icon" class="h-3.5 w-3.5 shrink-0 text-[#89b4fa]" />
        <span class="truncate">{{ f.label }}</span>
      </button>
    </aside>

    <div class="os-scroll flex-1 overflow-auto p-4">
      <pre class="whitespace-pre-wrap break-words leading-relaxed text-[#cdd6f4]">{{ content }}</pre>
    </div>
  </div>
</template>
