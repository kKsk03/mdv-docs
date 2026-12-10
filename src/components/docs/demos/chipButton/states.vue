<script setup lang="ts">
import { MdvChipButton } from '@mdv-ui/mdv'
import type { MdvChipButtonColor } from '@mdv-ui/mdv'

const colors: MdvChipButtonColor[] = ['primary', 'secondary', 'tertiary', 'error']
</script>

<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap items-center gap-3">
      <MdvChipButton v-for="color in colors" :key="color" :color="color" :label="color" />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <MdvChipButton>Bordered action</MdvChipButton>
      <MdvChipButton :border="false">Borderless action</MdvChipButton>
      <MdvChipButton disabled>Unavailable action</MdvChipButton>
      <MdvChipButton href="#disabled-help" disabled>Unavailable link</MdvChipButton>
    </div>
    <p id="disabled-help" class="text-sm text-mdv-on-surface-variant">
      Disabled links keep link semantics and cannot navigate.
    </p>
  </div>
</template>
