<script setup lang="ts">
import { MdvChip, MdvChipSet, MdvIcon } from '@mdv-ui/mdv'
import type { MdvChipColor } from '@mdv-ui/mdv'
import image from '@iconify-icons/material-symbols/image-outline'

const colors: MdvChipColor[] = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'error', 'info', '#006c4c']
</script>

<template>
  <div class="grid gap-4">
    <MdvChipSet label="Release filters">
      <MdvChip variant="filter" shape="round" appearance="tonal" color="tertiary" label="Announcements" />
      <MdvChip variant="static" shape="round" appearance="tonal">Published</MdvChip>
      <MdvChip variant="static" shape="round" appearance="tonal" color="secondary">128 results</MdvChip>
      <MdvChip variant="static" shape="round" appearance="tonal" color="tertiary">Scheduled</MdvChip>
      <MdvChip variant="filter" shape="round" appearance="tonal" label="Archived" disabled />
      <MdvChip variant="filter" label="With images">
        <template #leading><MdvIcon :icon="image" /></template>
      </MdvChip>
    </MdvChipSet>
    <MdvChipSet label="Theme roles and a local seed">
      <MdvChip variant="filter" shape="round" appearance="tonal" label="Featured" elevated />
      <MdvChip v-for="color in colors" :key="color" variant="filter" shape="round" appearance="tonal" :label="color" :color="color" />
    </MdvChipSet>
  </div>
</template>
