<script setup lang="ts">
import { MdvList, MdvListItem } from '@mdv-ui/mdv'
import type { MdvListGroup } from '@mdv-ui/mdv'

const announcements = [
  { id: 'maintenance', title: 'Scheduled maintenance' },
  { id: 'release', title: 'New workspace release' },
  { id: 'survey', title: 'Share your feedback' },
]
const groups: MdvListGroup<(typeof announcements)[number]>[] = [
  { key: 'pinned', label: 'Pinned', items: announcements.slice(0, 1) },
  { key: 'all', label: 'All', items: announcements },
]
</script>

<template>
  <MdvList
    :groups="groups"
    item-key="id"
    variant="expressive"
    layout="segmented"
    aria-label="Announcements"
  >
    <template #item="{ item }">
      <MdvListItem :headline="item.title" />
    </template>
  </MdvList>
</template>
