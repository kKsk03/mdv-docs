<script setup lang="ts">
import { ref } from 'vue'
import { MdvChoice, MdvChoiceGroup, MdvSelect } from '@mdv-ui/mdv'
import type { MdvChoiceColor, MdvChoiceModelValue, MdvChoiceShape, MdvChoiceVariant } from '@mdv-ui/mdv'

const variant = ref<MdvChoiceVariant>('filled')
const shape = ref<MdvChoiceShape>('round')
const color = ref<MdvChoiceColor>('primary')
const selected = ref<MdvChoiceModelValue>('all')
const variants = ['filled', 'tonal', 'outlined'].map(value => ({ value, label: value }))
const shapes = ['square', 'round'].map(value => ({ value, label: value }))
const colors: MdvChoiceColor[] = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'error', 'info', '#006c4c']
const colorOptions = colors.map(value => ({ value, label: value }))
</script>

<template>
  <div class="grid gap-4">
    <div class="grid gap-3 sm:grid-cols-3">
      <MdvSelect :model-value="variant" :options="variants" label="Variant" @update:model-value="variant = $event as MdvChoiceVariant" />
      <MdvSelect :model-value="shape" :options="shapes" label="Shape" @update:model-value="shape = $event as MdvChoiceShape" />
      <MdvSelect :model-value="color" :options="colorOptions" label="Color" @update:model-value="color = $event as MdvChoiceColor" />
    </div>
    <MdvChoiceGroup v-model="selected" label="Announcement category" name="category" :variant="variant" :shape="shape" :color="color">
      <MdvChoice value="all" label="All" />
      <MdvChoice value="news" label="News" />
      <MdvChoice value="guides" label="Guides" />
      <MdvChoice value="archive" label="Archive" disabled />
    </MdvChoiceGroup>
    <p class="text-sm text-mdv-on-surface-variant" role="status">Category: {{ selected }} · {{ variant }} · {{ shape }} · {{ color }}</p>
  </div>
</template>
