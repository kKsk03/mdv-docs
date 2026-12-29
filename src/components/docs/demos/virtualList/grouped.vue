<script setup lang="ts">
import { MdvListItem, MdvVirtualList } from '@mdv-ui/mdv'
import type { MdvListGroup } from '@mdv-ui/mdv'

const announcements = Array.from({ length: 30 }, (_, index) => ({
  id: index + 1,
  title: `Announcement ${index + 1}`,
}))

const groups: MdvListGroup<(typeof announcements)[number]>[] = [
  { key: 'pinned', label: 'Pinned', items: announcements.slice(0, 5) },
  { key: 'all', label: 'All announcements', items: announcements },
]
</script>

<template>
  <MdvVirtualList
    :groups="groups"
    item-key="id"
    :item-height="56"
    :group-header-height="48"
    variant="expressive"
    layout="segmented"
    aria-label="Announcements"
    class="rounded-xl border border-mdv-outline-variant"
    style="max-height: 320px"
  >
    <template #item="{ item }">
      <MdvListItem :headline="item.title" />
    </template>
  </MdvVirtualList>
</template>
