<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'
import ChoiceAppearanceDemo from '@/components/docs/demos/choice/appearance.vue'
import ChoiceSpacingDemo from '@/components/docs/demos/choice/spacing.vue'
import ChoiceFormDemo from '@/components/docs/demos/choice/form.vue'

const groupProps: ApiTableItem[] = [
  { name: 'modelValue', attribute: 'v-model', type: 'MdvChoiceModelValue', default: 'null', description: 'The accepted selected value, or null when nothing is selected. A controlled parent must accept update:modelValue requests.' },
  { name: 'name', type: 'string', description: 'Native radio name. When set, the selected enabled value is included in FormData.' },
  { name: 'label', type: 'string', default: "''", description: 'Visible group label rendered as legend. The label slot takes precedence.' },
  { name: 'variant', type: "'filled' | 'tonal' | 'outlined'", default: "'filled'", description: 'Selected-state appearance. Filled uses color/on-color, tonal uses the matching container pair, and outlined uses a transparent surface with colored text and outline.' },
  { name: 'shape', type: "'square' | 'round'", default: "'square'", description: 'Square uses the small corner radius. Round uses pill-shaped ends.' },
  { name: 'color', type: 'MdvChoiceColor', default: "'primary'", description: 'Theme or seed color applied to the selected choice. Accepts primary, secondary, tertiary, success, warning, error, info, or #RGB/#RRGGBB.' },
  { name: 'spacing', type: 'MdvChoiceSpacing', default: "'standard'", description: 'Gap between choices: compact (8px), standard (12px 20px), comfortable (20px 28px), a numeric pixel value, or a CSS length.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables every choice in the group. A disabled fieldset is also honored.' },
  { name: 'required', type: 'boolean', default: 'false', description: 'Uses native radio validation to require one enabled choice in the group.' },
]
const choiceProps: ApiTableItem[] = [
  { name: 'value', type: 'MdvChoiceValue', description: 'Required string or numeric value for this choice.' },
  { name: 'label', type: 'string', default: "''", description: 'Visible label text. The default slot takes precedence.' },
  { name: 'name', type: 'string', description: 'Native radio name when the choice is used outside a ChoiceGroup, or when the group does not provide a name.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables this choice and excludes it from native form submission.' },
  { name: 'required', type: 'boolean', default: 'false', description: 'Native required state for a standalone choice. Prefer group-level required for one-of-many validation.' },
]
const groupSlots: SlotTableItem[] = [
  { name: 'default', description: 'MdvChoice children. No slot parameters.' },
  { name: 'label', description: 'Replaces the visible legend. No slot parameters.' },
]
const choiceSlots: SlotTableItem[] = [
  { name: 'default', description: 'Replaces the visible choice label. No slot parameters.' },
]
</script>

# Choice Group

Use `MdvChoiceGroup` and `MdvChoice` for a compact, single-selection category control. Bind `v-model` to the selected value. The application decides what selection means, such as loading a category route or requesting matching records.

## Appearance and color

Choose `filled`, `tonal`, or `outlined` with `variant`. The default is filled. `shape="round"` makes pill-shaped choices, while the default square shape uses the small corner radius. `color` sets the selected color roles independently of the shape and variant.

<DemoBlock>
  <ChoiceAppearanceDemo />
  <template #source>

```vue:line-numbers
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
```

  </template>
</DemoBlock>

Filled uses the selected theme color and its matching on-color. Tonal uses that color's container and on-container roles. Outlined keeps a transparent surface and applies the color to selected text and outline. Preset colors follow the active light, dark, or dynamic theme. A `#RGB` or `#RRGGBB` seed creates local roles for this group without changing the page theme.

## Spacing

Choose `compact`, `standard`, or `comfortable`, or pass a custom CSS gap. Numeric values are treated as pixels. The spacing sets both row and column gaps for wrapped choices.

<DemoBlock>
  <ChoiceSpacingDemo />
  <template #source>

```vue:line-numbers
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
```

  </template>
</DemoBlock>

## Forms and keyboard

The group uses native radio inputs inside a `fieldset` and `legend`. Set `name` to include the selected enabled value in `FormData`, and set group-level `required` to require a selection. A native form reset restores the model value present when the group mounted. Arrow keys move and select among enabled choices; Home and End select the first and last enabled choices.

<DemoBlock>
  <ChoiceFormDemo />
  <template #source>

```vue:line-numbers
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
```

  </template>
</DemoBlock>

## API

### MdvChoiceGroup

<ApiTable :items="groupProps" />

<SlotsTable :items="groupSlots" />

### MdvChoice

<ApiTable :items="choiceProps" />

<SlotsTable :items="choiceSlots" />

The group emits `update:modelValue` with the requested string or numeric value. `MdvChoice` renders a native radio input wrapped by its visible label. Group-level `name`, `form`, `disabled`, and `required` apply to its child radios; a choice-level `disabled` still disables only that option. Use the group label or label slot for the legend, and provide an accessible group name when no visible label is present.

Import `MdvChoiceColor`, `MdvChoiceModelValue`, `MdvChoiceShape`, `MdvChoiceSpacing`, `MdvChoiceSpacingPreset`, `MdvChoiceValue`, and `MdvChoiceVariant` from `@mdv-ui/mdv`. Category fetching, filtering, and route changes remain application behavior.
