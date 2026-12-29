<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Inbox, Instagram, Linkedin, Mail as MailIcon, Send } from 'lucide-vue-next'
import { PORTFOLIO } from '@/data/portfolio'
import { pushNotification } from '@/stores/osStore'

const tab = ref<'inbox' | 'compose'>('inbox')
const senderName = ref('')
const subject = ref('')
const message = ref('')

function copyEmail() {
  try {
    navigator.clipboard?.writeText(PORTFOLIO.socials.email.address)
  } catch {
    // ignore offline clipboard
  }
  pushNotification({
    appName: 'Mail',
    appIcon: './macos-icons/mail.png',
    title: 'Email disalin',
    body: PORTFOLIO.socials.email.address,
  })
}

function sendMail() {
  const s = encodeURIComponent(subject.value || `Kolaborasi dari ${senderName.value || 'Pengunjung'}`)
  const b = encodeURIComponent(`${message.value}\n\n— ${senderName.value}`)
  window.open(`mailto:${PORTFOLIO.socials.email.address}?subject=${s}&body=${b}`, '_self')
  pushNotification({
    appName: 'Mail',
    appIcon: './macos-icons/mail.png',
    title: 'Membuka aplikasi email',
    body: `Tujuan: ${PORTFOLIO.socials.email.address}`,
  })
}
</script>

<template>
  <div class="flex h-full w-full overflow-hidden">
    <!-- Sidebar -->
    <aside class="hidden w-[184px] shrink-0 flex-col border-r border-black/[0.07] bg-black/[0.03] p-2.5 dark:border-white/[0.07] dark:bg-white/[0.025] sm:flex">
      <button
        type="button"
        class="mb-1 flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12.5px]"
        :class="tab === 'inbox' ? 'bg-[#0a84ff] font-medium text-white' : 'hover:bg-black/5 dark:hover:bg-white/5'"
        @click="tab = 'inbox'"
      >
        <Inbox class="h-3.5 w-3.5" />
        <span>Inbox</span>
      </button>
      <button
        type="button"
        class="mb-3 flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12.5px]"
        :class="tab === 'compose' ? 'bg-[#0a84ff] font-medium text-white' : 'hover:bg-black/5 dark:hover:bg-white/5'"
        @click="tab = 'compose'"
      >
        <Send class="h-3.5 w-3.5" />
        <span>Tulis Pesan</span>
      </button>

      <div class="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider opacity-45">Socials</div>
      <a
        :href="PORTFOLIO.socials.instagram.url"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] hover:bg-black/5 dark:hover:bg-white/5"
      >
        <Instagram class="h-3.5 w-3.5 text-pink-500" />
        <span class="truncate">{{ PORTFOLIO.socials.instagram.handle }}</span>
      </a>
      <a
        :href="PORTFOLIO.socials.linkedin.url"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] hover:bg-black/5 dark:hover:bg-white/5"
      >
        <Linkedin class="h-3.5 w-3.5 text-sky-500" />
        <span class="truncate">{{ PORTFOLIO.socials.linkedin.handle }}</span>
      </a>
    </aside>

    <!-- Main Pane -->
    <div class="os-scroll flex-1 overflow-y-auto p-5">
      <div class="mb-4 flex gap-2 sm:hidden">
        <button type="button" class="rounded-full px-3 py-1 text-[11.5px] font-medium" :class="tab === 'inbox' ? 'bg-[#0a84ff] text-white' : 'bg-black/10 dark:bg-white/10'" @click="tab = 'inbox'">Inbox</button>
        <button type="button" class="rounded-full px-3 py-1 text-[11.5px] font-medium" :class="tab === 'compose' ? 'bg-[#0a84ff] text-white' : 'bg-black/10 dark:bg-white/10'" @click="tab = 'compose'">Tulis Pesan</button>
      </div>

      <div v-if="tab === 'inbox'" class="mx-auto max-w-[600px] space-y-4">
        <div class="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="text-[11px] font-semibold text-[#0a84ff]">Welcome Message</div>
              <h2 class="mt-0.5 text-[16px] font-bold">{{ PORTFOLIO.copywriting.footerHeading }}</h2>
              <div class="mt-1 text-[11.5px] opacity-60">Dari: {{ PORTFOLIO.profile.fullName }} &lt;{{ PORTFOLIO.socials.email.address }}&gt;</div>
            </div>
            <MailIcon class="h-5 w-5 shrink-0 text-[#0a84ff]" />
          </div>
          <p class="mt-4 text-[13px] leading-relaxed opacity-85">
            {{ PORTFOLIO.copywriting.footerCopy }}
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-full bg-[#0a84ff] px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#0071e3]"
              @click="tab = 'compose'"
            >
              <Send class="h-3.5 w-3.5" />
              <span>Balas Pesan</span>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-full bg-black/[0.06] px-3.5 py-1.5 text-[12px] font-medium hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20"
              @click="copyEmail"
            >
              <Copy class="h-3.5 w-3.5" />
              <span>Salin Email</span>
            </button>
          </div>
        </div>
      </div>

      <form v-else class="mx-auto max-w-[580px] space-y-3" @submit.prevent="sendMail">
        <h2 class="text-[15px] font-bold">Kirim Email ke {{ PORTFOLIO.profile.shortName }}</h2>
        <div>
          <label class="mb-1 block text-[11px] font-medium opacity-70">Kepada</label>
          <div class="rounded-lg border border-black/10 bg-black/[0.04] px-3 py-2 text-[12.5px] dark:border-white/10 dark:bg-white/[0.05]">
            {{ PORTFOLIO.socials.email.address }}
          </div>
        </div>
        <div>
          <label class="mb-1 block text-[11px] font-medium opacity-70">Nama Anda</label>
          <input
            v-model="senderName"
            type="text"
            placeholder="Nama / instansi"
            class="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-[12.5px] outline-none focus:border-[#0a84ff] dark:border-white/10 dark:bg-white/[0.06]"
          />
        </div>
        <div>
          <label class="mb-1 block text-[11px] font-medium opacity-70">Subjek</label>
          <input
            v-model="subject"
            type="text"
            placeholder="Diskusi proyek / kolaborasi"
            class="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-[12.5px] outline-none focus:border-[#0a84ff] dark:border-white/10 dark:bg-white/[0.06]"
          />
        </div>
        <div>
          <label class="mb-1 block text-[11px] font-medium opacity-70">Pesan</label>
          <textarea
            v-model="message"
            rows="6"
            placeholder="Tulis pesan Anda di sini..."
            class="w-full resize-none rounded-lg border border-black/10 bg-white px-3 py-2 text-[12.5px] outline-none focus:border-[#0a84ff] dark:border-white/10 dark:bg-white/[0.06]"
          />
        </div>
        <button
          type="submit"
          class="inline-flex items-center gap-2 rounded-full bg-[#0a84ff] px-5 py-2 text-[12.5px] font-medium text-white hover:bg-[#0071e3]"
        >
          <Send class="h-3.5 w-3.5" />
          <span>Kirim via Email Client</span>
        </button>
      </form>
    </div>
  </div>
</template>
