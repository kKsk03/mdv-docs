<script setup lang="ts">
import { ref } from 'vue'
import { MdvChipButton, MdvIcon } from '@mdv-ui/mdv'
import key from '@iconify-icons/material-symbols/key'

const message = ref('No action yet.')
</script>

<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap items-center gap-3">
      <MdvChipButton label="Recover password" @click="message = 'Password recovery opened.'">
        <template #leading><MdvIcon :icon="key" /></template>
      </MdvChipButton>
      <MdvChipButton href="#chip-button-help">Open help</MdvChipButton>
    </div>
    <p id="chip-button-help" class="text-sm text-mdv-on-surface-variant" role="status">
      {{ message }}
    </p>
  </div>
</template>
