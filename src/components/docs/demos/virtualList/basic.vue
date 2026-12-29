<script setup lang="ts">
import { useId } from 'vue'
import { MdvButton, MdvListItem, MdvVirtualList } from '@mdv-ui/mdv'

const listId = useId()
const items = Array.from({ length: 10_000 }, (_, index) => ({
  id: index + 1,
  title: `Record ${index + 1}`,
}))

function jump(where: 'start' | 'end') {
  const list = document.getElementById(listId)
  if (list) list.scrollTop = where === 'start' ? 0 : list.scrollHeight
}
</script>

<template>
  <div class="grid min-w-0 gap-4">
    <div class="flex flex-wrap gap-2">
      <MdvButton variant="outlined" @click="jump('start')">First row</MdvButton>
      <MdvButton variant="outlined" @click="jump('end')">Last row</MdvButton>
    </div>
    <MdvVirtualList
      :id="listId"
      :items="items"
      item-key="id"
      :item-height="56"
      aria-label="Local records"
      class="h-72 rounded-xl border border-mdv-outline-variant"
    >
      <template #item="{ item }">
        <MdvListItem :headline="item.title" />
      </template>
    </MdvVirtualList>
  </div>
</template>
