<script setup lang="ts">
import { ref, useTemplateRef, watch, type Component } from 'vue'
import { useRoute } from 'vue-router'
import SideNav from './SideNav.vue'
import TopBar from './TopBar.vue'

defineProps<{ menu: { to: string; label: string; icon: Component }[] }>()

const drawer = useTemplateRef('drawer')
const open = ref(false)
function show() {
  drawer.value?.showModal()
  open.value = true
}
const route = useRoute()
watch(
  () => route.path,
  () => drawer.value?.close(),
)
</script>

<template>
  <a
    href="#konten"
    class="sr-only z-20 rounded-control bg-primary px-lg py-sm font-semibold text-on-primary focus:not-sr-only focus:fixed focus:top-sm focus:left-sm"
    >Lewati ke konten utama</a
  >
  <div class="min-h-dvh lg:flex">
    <aside
      class="sticky top-0 hidden h-dvh w-65 shrink-0 border-r border-border lg:block print:hidden"
    >
      <SideNav :menu="menu" />
    </aside>
    <TopBar :open="open" @menu="show" />
    <dialog
      ref="drawer"
      aria-label="Menu"
      class="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-65 backdrop:bg-text/50"
      @close="open = false"
      @click.self="drawer?.close()"
    >
      <SideNav :menu="menu" />
    </dialog>
    <main id="konten" tabindex="-1" class="min-w-0 flex-1 p-lg md:p-page lg:p-main">
      <slot />
    </main>
  </div>
</template>
