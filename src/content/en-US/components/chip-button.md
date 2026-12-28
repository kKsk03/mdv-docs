<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'
import ChipButtonBasicDemo from '@/components/docs/demos/chipButton/basic.vue'
import ChipButtonSizesDemo from '@/components/docs/demos/chipButton/sizes.vue'
import ChipButtonStatesDemo from '@/components/docs/demos/chipButton/states.vue'

const chipButtonProps: ApiTableItem[] = [
  { name: 'size', type: "'standard' | 'compact' | MdvChipButtonLength", default: "'standard'", description: 'Standard, compact, or visible surface height. CSS lengths accept units such as px and rem, and numbers are interpreted as pixels. A custom height keeps the 48px interaction target.' },
  { name: 'labelSize', type: 'MdvChipButtonLength', description: 'Sets the label font size, such as 12px, 0.75rem, or the number 12 for 12px. When omitted, preset typography is used, with standard typography as the custom-size default.' },
  { name: 'paddingInline', type: 'MdvChipButtonLength', description: 'Sets logical inline padding, such as 8px, 0.5rem, or the number 8 for 8px. When omitted, preset padding is used, with 16px as the custom-size default.' },
  { name: 'border', type: 'boolean', default: 'true', description: 'Controls the outline. Keyboard focus remains visible with either setting.' },
  { name: 'label', type: 'string', default: "''", description: 'Text displayed when the default slot is not provided.' },
  { name: 'color', type: 'MdvChipButtonColor', description: 'Theme color, Material Design Vue semantic color, or a #RGB/#RRGGBB seed. Omitted preserves Assist default color roles.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the button or link and blocks caller activation listeners.' },
  { name: 'href', type: 'string', description: 'Renders a native link when supplied, including an empty string. Native link attributes such as target, rel, and download are forwarded.' },
]
const chipButtonSlots: SlotTableItem[] = [
  { name: 'default', description: 'Visible label; takes precedence over the label prop.' },
  { name: 'leading', description: 'Decorative leading content, hidden from assistive technology and made non-interactive.' },
]
</script>

# Chip Button

Use `MdvChipButton` for a standalone compact action. It follows the Assist Chip theme roles and interaction feedback, with independent styles and sizing. It does not participate in `MdvChipSet` selection or removal behavior.

## Basic usage

Without `href`, the component renders a native button with `type="button"`. With `href`, it renders a native link, which suits navigation such as password recovery. The icon in this example is decorative. Its visible label provides the accessible name.

<DemoBlock>
  <ChipButtonBasicDemo />
  <template #source>

```vue:line-numbers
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
```

  </template>
</DemoBlock>

## Sizes

`standard` is the default. Its visible surface is 32px high, with Label Large typography, 16px horizontal padding, an 18px icon, and an 8px icon gap. `compact` reduces the visible surface to 28px and uses Label Medium typography, 10px horizontal padding, a 14px icon, and a 4px gap. `size` also accepts a CSS length or a number in pixels to set the visible surface height, such as `24px` or `24`. The component keeps a 48px interaction target with either a preset or custom height.

Use `labelSize` to set the label font size and `paddingInline` to set logical inline padding. Both accept CSS lengths or numeric pixel values. When omitted, they follow the selected preset. A custom size uses standard typography and 16px inline padding by default. The example sets the visible surface to `24px`, the label to `12px`, and inline padding to `8px`.

<DemoBlock>
  <ChipButtonSizesDemo />
  <template #source>

```vue:line-numbers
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
```

  </template>
</DemoBlock>

## Colors and states

When `color` is omitted, the component preserves Assist’s neutral label and primary leading icon. Setting a theme or seed color uses its accent color for the label, outline, and icon. `border` defaults to `true`. Set it to `false` to hide the outline. Disabled controls retain the shared neutral disabled treatment.

<DemoBlock>
  <ChipButtonStatesDemo />
  <template #source>

```vue:line-numbers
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
```

  </template>
</DemoBlock>

## API

### Props

<ApiTable :items="chipButtonProps" />

### Slots

<SlotsTable :items="chipButtonSlots" />

### Native attributes and accessibility

`class`, `style`, `id`, ARIA, `data-*`, native events, and attributes for the rendered element are forwarded to the button or link. Buttons always use `type="button"` and do not submit forms accidentally. Supply `aria-label` or `aria-labelledby` when the label is empty or the control contains only an icon.

A disabled link loses its `href` and receives `role="link"`, `aria-disabled="true"`, and `tabindex="-1"`. Caller activation listeners are blocked. Enabled links use native Enter navigation. Buttons preserve native Enter/Space activation. The component exposes `focus(options?)` and `blur()`.

The component supports light, dark, and local themes, RTL, keyboard focus, forced colors, and reduced motion. Keep labels readable when customizing dimensions; the interaction target remains 48px.

Import `MdvChipButtonColor`, `MdvChipButtonLength`, and `MdvChipButtonSize` from `@mdv-ui/mdv`. Compact is a Material Design Vue extension. The standard appearance follows the Assist Chip design. [Material 3 Chip specification](https://m3.material.io/components/chips/specs)
