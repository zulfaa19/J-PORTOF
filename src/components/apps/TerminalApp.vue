<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { PORTFOLIO } from '@/data/portfolio'
import { openApp, osState, type AppId } from '@/stores/osStore'

interface Line {
  kind: 'cmd' | 'out' | 'accent'
  text: string
}

const input = ref('')
const cmdHistory = ref<string[]>([])
const histIdx = ref(-1)
const scrollEl = ref<HTMLElement | null>(null)
const lines = ref<Line[]>([
  { kind: 'accent', text: 'Porto Mac OS v1.0 — Offline Portfolio Shell' },
  { kind: 'out', text: 'Ketik `help` untuk melihat daftar perintah yang tersedia.' },
])

function push(text: string, kind: Line['kind'] = 'out') {
  lines.value.push({ kind, text })
}

async function run() {
  const raw = input.value.trim()
  if (!raw) return
  cmdHistory.value.unshift(raw)
  histIdx.value = -1
  push(`isnaini@porto-mac ~ % ${raw}`, 'cmd')
  input.value = ''

  const [cmd, arg] = raw.toLowerCase().split(/\s+/)
  switch (cmd) {
    case 'help':
      push('Perintah tersedia:')
      push('  whoami     - Ringkasan profil Isnaini Zulfa')
      push('  about      - Bio lengkap')
      push('  skills     - Daftar Soft & Hard Skills')
      push('  tools      - Tools yang dikuasai')
      push('  projects   - Kategori karya & proyek')
      push('  kkn        - Pengalaman KKN UM-BBM')
      push('  org        - Pengalaman organisasi HMD TEP')
      push('  contact    - Instagram, LinkedIn, Email')
      push('  neofetch   - Info sistem Porto Mac')
      push('  ls         - Daftar app')
      push('  open <app> - Buka app (projects, about, resume, notes, mail, safari, settings)')
      push('  theme dark|light - Ganti tema sistem')
      push('  clear      - Bersihkan terminal')
      break
    case 'whoami':
      push(`${PORTFOLIO.profile.fullName} — ${PORTFOLIO.profile.program}, ${PORTFOLIO.profile.university}`)
      push(`Semester ${PORTFOLIO.profile.semester} · IPK ${PORTFOLIO.profile.gpa}`)
      break
    case 'about':
      PORTFOLIO.about.forEach((p) => push(p))
      break
    case 'skills':
      push(`Soft Skills (${PORTFOLIO.skills.soft.length}): ${PORTFOLIO.skills.soft.join(', ')}`)
      push(`Hard Skills (${PORTFOLIO.skills.hard.length}): ${PORTFOLIO.skills.hard.join(', ')}`)
      break
    case 'tools':
      push(`Data/Research: ${PORTFOLIO.tools.dataAnalysisAndResearch.map((t) => t.name).join(', ')}`)
      push(`Office: ${PORTFOLIO.tools.officeAndProductivity.map((t) => t.name).join(', ')}`)
      push(`Creative: ${PORTFOLIO.tools.creativeProduction.map((t) => t.name).join(', ')}`)
      break
    case 'projects':
      push('1. Desain Carousel (29 slide)')
      push('2. Infografis & Poster (4 karya)')
      push('3. SIE PDD HMD TEP 2025 (5 karya)')
      push('4. E-Book & E-Modul Heyzine (4 karya)')
      push('5. Pelatihan Personal Color for Smart Styling')
      push('6. Website, LMS & Media Pembelajaran (4 proyek digital)')
      break
    case 'kkn':
      push(`${PORTFOLIO.experiences.kkn.title} — ${PORTFOLIO.experiences.kkn.instagramHandle}`)
      push(PORTFOLIO.experiences.kkn.description)
      break
    case 'org':
      push(PORTFOLIO.experiences.collegeExperience.organization)
      break
    case 'contact':
      push(`Instagram : ${PORTFOLIO.socials.instagram.url}`)
      push(`LinkedIn  : ${PORTFOLIO.socials.linkedin.url}`)
      push(`Email     : ${PORTFOLIO.socials.email.address}`)
      break
    case 'neofetch':
      push('  ___ ___  Porto Mac OS', 'accent')
      push(' |_ _|_  / Host: Vue 3 + Vite + Tailwind (100% Offline)')
      push('  | | / /  User: Isnaini Zulfa Rakhmania')
      push(' |___/___| Prodi: S1 Teknologi Pendidikan UM')
      push('           IPK: 3,94/4,00 · Semester 6')
      push(`           Theme: ${osState.theme} · Font: ${osState.font}`)
      break
    case 'ls':
      push('projects  about  resume  experience  notes  terminal  mail  safari  vscode  settings  gallery')
      break
    case 'open': {
      const valid: AppId[] = ['projects', 'about', 'resume', 'experience', 'notes', 'terminal', 'mail', 'safari', 'vscode', 'settings', 'gallery']
      if (arg && valid.includes(arg as AppId)) {
        openApp(arg as AppId)
        push(`Membuka ${arg}...`, 'accent')
      } else {
        push(`App tidak dikenal: ${arg ?? ''}. Ketik \`ls\`.`)
      }
      break
    }
    case 'theme':
      if (arg === 'light' || arg === 'dark') {
        osState.theme = arg
        push(`Tema diubah ke ${arg}.`, 'accent')
      } else {
        push('Gunakan: theme dark atau theme light')
      }
      break
    case 'clear':
      lines.value = []
      break
    default:
      push(`zsh: command not found: ${cmd}. Ketik \`help\`.`)
  }

  await nextTick()
  if (scrollEl.value) scrollEl.value.scrollTop = scrollEl.value.scrollHeight
}

function onHistory(dir: number) {
  if (!cmdHistory.value.length) return
  const next = histIdx.value + dir
  if (next < 0) {
    histIdx.value = -1
    input.value = ''
    return
  }
  if (next < cmdHistory.value.length) {
    histIdx.value = next
    input.value = cmdHistory.value[next]
  }
}
</script>

<template>
  <div class="flex h-full w-full flex-col bg-[#0d1016] font-mono text-[12.5px] text-[#e2e8f0]">
    <div ref="scrollEl" class="os-scroll flex-1 space-y-1.5 overflow-y-auto p-4">
      <div
        v-for="(line, i) in lines"
        :key="i"
        class="whitespace-pre-wrap break-words leading-relaxed"
        :class="
          line.kind === 'cmd'
            ? 'font-semibold text-[#56d364]'
            : line.kind === 'accent'
              ? 'font-semibold text-[#38bdf8]'
              : 'text-[#cbd5e1]'
        "
      >
        {{ line.text }}
      </div>
      <form class="flex items-center gap-2 pt-1" @submit.prevent="run">
        <span class="shrink-0 font-semibold text-[#56d364]">isnaini@porto-mac ~ %</span>
        <input
          v-model="input"
          type="text"
          spellcheck="false"
          autocomplete="off"
          class="min-w-0 flex-1 bg-transparent text-[#f8fafc] outline-none"
          @keydown.up.prevent="onHistory(1)"
          @keydown.down.prevent="onHistory(-1)"
        />
      </form>
    </div>
  </div>
</template>
