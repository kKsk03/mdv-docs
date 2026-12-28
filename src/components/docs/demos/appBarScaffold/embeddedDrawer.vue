<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useId, useTemplateRef } from 'vue'
import {
  MdvAppBar,
  MdvAppBarScaffold,
  MdvCheckbox,
  MdvIcon,
  MdvIconButton,
  MdvModalNavigationDrawer,
  MdvNavigationDrawer,
  MdvNavigationDrawerItem,
  MdvNavigationRail,
  MdvNavigationRailItem,
  MdvTextField,
} from '@mdv-ui/mdv'
import inbox from '@iconify-icons/material-symbols/inbox'
import bookmark from '@iconify-icons/material-symbols/bookmark-outline'
import home from '@iconify-icons/material-symbols/home'
import menu from '@iconify-icons/material-symbols/menu'

const preview = useTemplateRef<HTMLElement>('preview')
const id = useId()
const menuId = `mail-folders-menu-${id}`
const drawerId = `mail-folders-drawer-${id}`
const modalId = `mail-folders-dialog-${id}`
const isDesktop = ref(false)
const canShowRail = ref(false)
const drawerOpen = ref(true)
const showRail = ref(true)
const modalOpen = ref(false)
const blockMargin = ref<string | number>('')
const inlineMargin = ref<string | number>('')
const pageRadius = ref<string | number>('')
const destinations = [
  { label: 'Inbox', icon: inbox },
  { label: 'Saved', icon: bookmark },
]
const destination = ref('Inbox')
let desktopQuery: MediaQueryList | undefined
let railQuery: MediaQueryList | undefined

async function syncViewport() {
  const root = preview.value
  const focused = root?.ownerDocument.activeElement
  const restoreFocus = focused instanceof HTMLElement && root?.contains(focused)

  isDesktop.value = desktopQuery?.matches ?? false
  canShowRail.value = railQuery?.matches ?? false
  if (isDesktop.value) modalOpen.value = false

  // Move focus to the menu when resizing hides the focused navigation control.
  if (restoreFocus) {
    await nextTick()
    if (!focused.isConnected || focused.closest('[hidden], [inert]')) {
      root?.ownerDocument.getElementById(menuId)?.focus({ preventScroll: true })
    }
  }
}

onMounted(() => {
  desktopQuery = window.matchMedia('(min-width: 1200px)')
  railQuery = window.matchMedia('(min-width: 600px)')
  desktopQuery.addEventListener('change', syncViewport)
  railQuery.addEventListener('change', syncViewport)
  void syncViewport()
})

onBeforeUnmount(() => {
  desktopQuery?.removeEventListener('change', syncViewport)
  railQuery?.removeEventListener('change', syncViewport)
})

function pixelValue(value: string | number) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined
}

function toggleDrawer() {
  if (isDesktop.value) drawerOpen.value = !drawerOpen.value
  else modalOpen.value = !modalOpen.value
}
</script>

<template>
  <div ref="preview" class="grid gap-4">
    <div v-if="isDesktop" class="grid gap-3">
      <div class="flex flex-wrap gap-x-6 gap-y-2">
        <MdvCheckbox v-model="drawerOpen" label="Drawer open" />
        <MdvCheckbox v-model="showRail" label="Show navigation rail" />
      </div>
      <div class="grid gap-3 sm:grid-cols-3">
        <MdvTextField
          v-model.number="blockMargin"
          label="Block margin (px)"
          type="number"
          min="0"
          step="any"
          placeholder="8"
          full-width
        />
        <MdvTextField
          v-model.number="inlineMargin"
          label="Inline margin (px)"
          type="number"
          min="0"
          step="any"
          placeholder="8"
          full-width
        />
        <MdvTextField
          v-model.number="pageRadius"
          label="Page radius (px)"
          type="number"
          min="0"
          step="any"
          placeholder="28"
          full-width
        />
      </div>
    </div>

    <div class="overflow-x-auto rounded-mdv-large" role="region" aria-label="Embedded drawer workspace" :tabindex="isDesktop ? 0 : undefined">
      <div class="flex h-80 overflow-hidden bg-mdv-surface" :class="{ 'min-w-[30rem]': isDesktop }">
        <MdvNavigationRail v-if="canShowRail && (!isDesktop || showRail)" aria-label="Primary navigation">
          <MdvNavigationRailItem label="Mail" active @click="destination = 'Inbox'">
            <template #icon><MdvIcon :icon="home" /></template>
          </MdvNavigationRailItem>
        </MdvNavigationRail>
        <MdvNavigationDrawer
          :id="drawerId"
          :model-value="isDesktop && drawerOpen"
          width="224px"
          aria-label="Mail folders"
          @update:model-value="drawerOpen = $event"
        >
          <MdvNavigationDrawerItem
            v-for="item in destinations"
            :key="item.label"
            :label="item.label"
            :active="destination === item.label"
            @click="destination = item.label"
          >
            <template #icon><MdvIcon :icon="item.icon" /></template>
          </MdvNavigationDrawerItem>
        </MdvNavigationDrawer>
        <MdvAppBarScaffold
          embedded-drawer
          :embedded-drawer-margin-block="pixelValue(blockMargin)"
          :embedded-drawer-margin-inline="pixelValue(inlineMargin)"
          :embedded-drawer-radius="pixelValue(pageRadius)"
          class="min-w-0 flex-1"
          :content-attrs="{ 'aria-label': 'Mail content' }"
        >
          <template #appbar>
            <MdvAppBar :title="destination" :heading-level="3">
              <template #leading>
                <MdvIconButton
                  :id="menuId"
                  variant="standard"
                  :aria-label="isDesktop ? 'Toggle mail folders' : 'Open mail folders'"
                  :aria-controls="isDesktop ? drawerId : modalId"
                  :aria-expanded="isDesktop ? drawerOpen : modalOpen"
                  :aria-haspopup="isDesktop ? undefined : 'dialog'"
                  @click="toggleDrawer"
                >
                  <MdvIcon :icon="menu" />
                </MdvIconButton>
              </template>
            </MdvAppBar>
          </template>
          <ul class="m-0 grid list-none gap-3 p-4">
            <li v-for="index in 6" :key="index" class="rounded-mdv-medium bg-mdv-surface-container-low p-4">
              Message {{ index }}
            </li>
          </ul>
        </MdvAppBarScaffold>
      </div>
    </div>
    <MdvModalNavigationDrawer v-if="!isDesktop" :id="modalId" v-model="modalOpen" title="Mail folders">
      <MdvNavigationDrawerItem
        v-for="item in destinations"
        :key="item.label"
        :label="item.label"
        :active="destination === item.label"
        @click="destination = item.label"
      >
        <template #icon><MdvIcon :icon="item.icon" /></template>
      </MdvNavigationDrawerItem>
    </MdvModalNavigationDrawer>
  </div>
</template>
