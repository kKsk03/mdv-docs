<script setup lang="ts">
import { ref } from 'vue'
import { MdvButton, MdvCheckbox, MdvChoice, MdvChoiceGroup } from '@mdv-ui/mdv'
import type { MdvChoiceModelValue } from '@mdv-ui/mdv'

const selected = ref<MdvChoiceModelValue>(null)
const disabled = ref(false)
const status = ref('Choose a delivery method, then submit.')

function submit(event: SubmitEvent) {
  const form = event.currentTarget as HTMLFormElement
  status.value = `Submitted ${new FormData(form).get('delivery')}.`
}
</script>

<template>
  <form class="grid gap-4" @submit.prevent="submit" @reset="status = 'Form reset.'">
    <MdvCheckbox v-model="disabled" label="Disable the whole group" />
    <MdvChoiceGroup v-model="selected" name="delivery" label="Delivery method" required :disabled="disabled">
      <MdvChoice value="pickup" label="Pickup" />
      <MdvChoice value="courier" label="Courier" />
      <MdvChoice value="express" label="Express delivery unavailable" disabled />
    </MdvChoiceGroup>
    <div class="flex flex-wrap gap-3">
      <MdvButton type="submit">Submit</MdvButton>
      <MdvButton type="reset" variant="outlined">Reset</MdvButton>
    </div>
    <p class="text-sm text-mdv-on-surface-variant" role="status">{{ status }} · Selected: {{ selected }}</p>
  </form>
</template>
