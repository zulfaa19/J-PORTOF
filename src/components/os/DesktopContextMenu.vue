<script setup lang="ts">
import { closeAllMenus, openApp, osState, resetWidgets } from '@/stores/osStore'
</script>

<template>
  <div
    v-if="osState.contextMenu"
    role="menu"
    class="fixed z-[85] w-[208px] rounded-[12px] border border-white/15 bg-[#1b1c24]/[0.94] p-1 text-[12.5px] text-white shadow-[0_18px_40px_rgba(0,0,0,0.58)] backdrop-blur-2xl"
    :style="{
      left: `${Math.min(osState.contextMenu.x, 1220)}px`,
      top: `${Math.min(osState.contextMenu.y, 680)}px`,
    }"
    @click.stop
  >
    <button type="button" class="ctx-item" @click="openApp('projects')">Open Projects</button>
    <button type="button" class="ctx-item" @click="openApp('resume')">Open CV.pdf</button>
    <button type="button" class="ctx-item" @click="openApp('about')">About Isnaini Zulfa</button>
    <div class="my-1 h-px bg-white/10" />
    <button type="button" class="ctx-item" @click="openApp('settings', { settingsTab: 'wallpaper' })">Change Wallpaper…</button>
    <button type="button" class="ctx-item" @click="openApp('settings', { settingsTab: 'widgets' })">Edit Widgets…</button>
    <button type="button" class="ctx-item" @click="resetWidgets(); closeAllMenus()">Reset Widget Positions</button>
    <div class="my-1 h-px bg-white/10" />
    <button type="button" class="ctx-item" @click="osState.theme = osState.theme === 'dark' ? 'light' : 'dark'; closeAllMenus()">
      Switch to {{ osState.theme === 'dark' ? 'Light' : 'Dark' }} Mode
    </button>
    <button type="button" class="ctx-item" @click="closeAllMenus(); osState.powerState = 'locked'">Lock Screen</button>
  </div>
</template>

<style scoped>
.ctx-item {
  @apply flex w-full cursor-default items-center rounded-[7px] px-2.5 py-1.5 text-left transition-colors hover:bg-[#0a84ff] hover:text-white;
}
</style>
