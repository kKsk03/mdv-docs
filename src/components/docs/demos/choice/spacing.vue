<script setup lang="ts">
import { ref } from 'vue'
import { MdvChoice, MdvChoiceGroup, MdvSelect } from '@mdv-ui/mdv'
import type { MdvChoiceModelValue, MdvChoiceSpacing } from '@mdv-ui/mdv'

const spacing = ref<MdvChoiceSpacing>('standard')
const selected = ref<MdvChoiceModelValue>('compact')
const options = [
  { value: 'compact', label: 'Compact · 8px' },
  { value: 'standard', label: 'Standard · 12px 20px' },
  { value: 'comfortable', label: 'Comfortable · 20px 28px' },
  { value: '4px 12px', label: 'Custom · 4px 12px' },
]
</script>

<template>
  <div class="grid gap-4">
    <MdvSelect :model-value="spacing" :options="options" label="Choice spacing" @update:model-value="spacing = $event as MdvChoiceSpacing" />
    <MdvChoiceGroup v-model="selected" label="Workspace section" :spacing="spacing" variant="tonal">
      <MdvChoice value="compact" label="Compact" />
      <MdvChoice value="standard" label="Standard" />
      <MdvChoice value="comfortable" label="Comfortable" />
      <MdvChoice value="custom" label="A longer category label wraps when space is limited" />
    </MdvChoiceGroup>
    <p class="text-sm text-mdv-on-surface-variant" role="status">Spacing: {{ spacing }} · Selected: {{ selected }}</p>
  </div>
</template>
