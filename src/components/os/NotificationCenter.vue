<script setup lang="ts">
import { Bell, X } from 'lucide-vue-next'
import { closeAllMenus, openApp, osState } from '@/stores/osStore'
import { computed } from 'vue'

const todayLabel = computed(() =>
  new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
)
</script>

<template>
  <!-- Notification Center Drawer -->
  <div
    v-if="osState.notificationCenterOpen"
    class="fixed right-2.5 top-[38px] z-[70] flex max-h-[calc(100vh-116px)] w-[320px] max-w-[calc(100vw-20px)] flex-col overflow-hidden rounded-[20px] border border-white/15 bg-[#1b1c24]/[0.9] text-white shadow-[0_24px_60px_rgba(0,0,0,0.58)] backdrop-blur-2xl"
    @click.stop
  >
    <div class="flex items-center justify-between border-b border-white/10 px-4 py-3">
      <div>
        <div class="text-[13px] font-semibold">Notification Center</div>
        <div class="text-[10.5px] text-white/55">{{ todayLabel }}</div>
      </div>
      <button
        v-if="osState.notifications.length > 0"
        type="button"
        class="rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-medium hover:bg-white/20"
        @click="osState.notifications = []"
      >
        Clear
      </button>
    </div>

    <div class="os-scroll flex-1 overflow-y-auto p-3">
      <div v-if="osState.notifications.length === 0" class="flex flex-col items-center justify-center py-10 text-center text-white/45">
        <Bell class="mb-2 h-6 w-6 opacity-60" />
        <p class="text-[12px]">Tidak ada notifikasi baru</p>
      </div>
      <div v-else class="flex flex-col gap-2">
        <button
          v-for="n in osState.notifications"
          :key="n.id"
          type="button"
          class="flex items-start gap-2.5 rounded-[14px] border border-white/10 bg-white/[0.06] p-2.5 text-left transition-colors hover:bg-white/[0.11]"
          @click="n.actionAppId && openApp(n.actionAppId); closeAllMenus()"
        >
          <img :src="n.appIcon" alt="" class="mt-0.5 h-8 w-8 shrink-0 rounded-[7px] object-contain" />
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10.5px] font-semibold text-white/60">{{ n.appName }}</span>
              <span class="text-[9.5px] text-white/40">{{ n.time }}</span>
            </div>
            <div class="truncate text-[12px] font-semibold text-white">{{ n.title }}</div>
            <p class="mt-0.5 text-[11px] leading-snug text-white/70">{{ n.body }}</p>
          </div>
        </button>
      </div>
    </div>
  </div>

  <!-- Live Toast -->
  <div
    v-if="osState.toast"
    class="fixed right-3 top-[42px] z-[90] flex w-[300px] max-w-[calc(100vw-24px)] items-start gap-2.5 rounded-[16px] border border-white/15 bg-[#1b1c24]/[0.94] p-3 text-white shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
  >
    <img :src="osState.toast.appIcon" alt="" class="h-8 w-8 shrink-0 rounded-[7px] object-contain" />
    <div class="min-w-0 flex-1">
      <div class="truncate text-[12px] font-semibold">{{ osState.toast.title }}</div>
      <div class="mt-0.5 text-[11px] text-white/70">{{ osState.toast.body }}</div>
    </div>
    <button
      type="button"
      aria-label="Dismiss notification"
      class="text-white/45 hover:text-white"
      @click="osState.toast = null"
    >
      <X class="h-3.5 w-3.5" />
    </button>
  </div>
</template>
