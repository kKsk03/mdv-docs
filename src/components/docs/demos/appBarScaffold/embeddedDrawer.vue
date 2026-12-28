<script setup lang="ts">
import { ref } from 'vue'
import {
  MdvAppBar,
  MdvAppBarScaffold,
  MdvCheckbox,
  MdvIcon,
  MdvNavigationDrawer,
  MdvNavigationDrawerItem,
  MdvNavigationRail,
  MdvNavigationRailItem,
} from '@mdv-ui/mdv'
import inbox from '@iconify-icons/material-symbols/inbox'
import bookmark from '@iconify-icons/material-symbols/bookmark-outline'
import home from '@iconify-icons/material-symbols/home'

const drawerOpen = ref(true)
const showRail = ref(false)
const destinations = [
  { label: 'Inbox', icon: inbox },
  { label: 'Saved', icon: bookmark },
]
const destination = ref('Inbox')
</script>

<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap gap-x-6 gap-y-2">
      <MdvCheckbox v-model="drawerOpen" label="Drawer open" />
      <MdvCheckbox v-model="showRail" label="Show navigation rail" />
    </div>

    <div class="overflow-x-auto rounded-mdv-large" role="region" aria-label="Embedded drawer workspace" tabindex="0">
      <div class="flex h-80 min-w-[30rem] overflow-hidden bg-mdv-surface">
        <MdvNavigationRail v-if="showRail" aria-label="Primary navigation">
          <MdvNavigationRailItem label="Mail" active>
            <template #icon><MdvIcon :icon="home" /></template>
          </MdvNavigationRailItem>
        </MdvNavigationRail>
        <MdvNavigationDrawer v-model="drawerOpen" width="224px" aria-label="Mail folders">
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
          class="min-w-0 flex-1"
          :content-attrs="{ 'aria-label': 'Mail content' }"
        >
          <template #appbar>
            <MdvAppBar :title="destination" :heading-level="3" />
          </template>
          <ul class="m-0 grid list-none gap-3 p-4">
            <li v-for="index in 6" :key="index" class="rounded-mdv-medium bg-mdv-surface-container-low p-4">
              Message {{ index }}
            </li>
          </ul>
        </MdvAppBarScaffold>
      </div>
    </div>
  </div>
</template>
