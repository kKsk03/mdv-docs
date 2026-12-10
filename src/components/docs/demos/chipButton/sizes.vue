<script setup lang="ts">
import { MdvChipButton } from '@mdv-ui/mdv'
</script>

<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap items-center gap-3">
      <MdvChipButton size="standard">Standard action</MdvChipButton>
      <MdvChipButton size="compact">Compact action</MdvChipButton>
    </div>
    <div class="w-48 rounded-lg border border-mdv-outline-variant p-3">
      <MdvChipButton
        size="24px"
        label-size="12px"
        padding-inline="8px"
      >
        Custom dimensions
      </MdvChipButton>
    </div>
    <p class="text-sm text-mdv-on-surface-variant">
      The custom surface is 24px high, with 12px text and 8px inline padding. The interaction target remains 48px high.
    </p>
  </div>
</template>
