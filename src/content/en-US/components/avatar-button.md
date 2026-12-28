<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import type { ApiTableItem } from '@/components/docs/api-table.types'
import AvatarButtonBasicDemo from '@/components/docs/demos/avatarButton/basic.vue'
import AvatarButtonAppearanceDemo from '@/components/docs/demos/avatarButton/appearance.vue'

const avatarButtonProps: ApiTableItem[] = [
  { name: 'src', type: 'string', description: 'Required image URL. The image is centered and cropped to fill the avatar.' },
  { name: 'size', type: 'MdvAvatarButtonSize', default: "'m'", description: "Visible avatar side length. Presets s, m, and l are 32px, 40px, and 56px. Numbers are pixels, and CSS lengths are accepted. The button keeps a minimum 48px interaction target." },
  { name: 'shape', type: 'MdvAvatarButtonShape', default: "'round'", description: "Round is circular, rounded uses the Material Design Vue small corner token, and square has right-angle corners." },
  { name: 'radius', type: 'number | string', description: 'Overrides the shape preset. Numbers are pixels, and CSS border-radius values are accepted.' },
  { name: 'borderWidth', type: 'number | string', default: '2px', description: 'Sets the avatar outline width. Numbers are pixels, and CSS lengths are accepted.' },
  { name: 'type', type: 'MdvButtonType', default: "'button'", description: 'Native button type. The default prevents accidental form submission.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the button and blocks native activation.' },
]
</script>

# Avatar Button

Use `MdvAvatarButton` when an avatar is the visible control for an account menu, profile, or other avatar-related action. It is a native button that reuses the `MdvAvatar` shape and size API.

## Basic usage

Provide an accessible name with `aria-label` or `aria-labelledby`. The nested image is decorative because the button name describes the action. The component uses `type="button"` by default and forwards native attributes and events to the button.

<DemoBlock>
  <AvatarButtonBasicDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { ref } from 'vue'
import { MdvAvatarButton } from '@mdv-ui/mdv'
import profileUrl from '@/assets/images/avatar-profile.png'

const message = ref('No profile action yet.')
</script>

<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap items-center gap-4">
      <MdvAvatarButton
        :src="profileUrl"
        aria-label="Open Alex Lee's profile"
        @click="message = 'Alex Lee profile opened.'"
      />
      <MdvAvatarButton
        :src="profileUrl"
        aria-label="Open Alex Lee's profile in a new view"
        type="button"
        @click="message = 'The profile action used a native button.'"
      />
    </div>
    <p class="text-sm text-mdv-on-surface-variant" role="status">{{ message }}</p>
  </div>
</template>
```

  </template>
</DemoBlock>

## Sizes and shapes

Choose `round`, `rounded`, or `square`. Override a shape preset with `radius`, and use `size` to set the visible avatar side length. Numeric values are pixels, and CSS values such as `2.25rem` are also accepted. The outline is 2px by default. Set `borderWidth` to a number of pixels or a CSS length to adjust it. The button remains at least 48px in both dimensions so the action has a suitable touch target.

<DemoBlock>
  <AvatarButtonAppearanceDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { MdvAvatarButton } from '@mdv-ui/mdv'
import profileUrl from '@/assets/images/avatar-profile.png'
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton :src="profileUrl" size="s" aria-label="Open Alex Lee's profile" />
      <span class="text-sm">Round · 32px avatar · 48px target</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton
        :src="profileUrl"
        shape="rounded"
        aria-label="Open Alex Lee's profile"
      />
      <span class="text-sm">Rounded · 40px avatar</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton
        :src="profileUrl"
        size="l"
        shape="square"
        aria-label="Open Alex Lee's profile"
      />
      <span class="text-sm">Square · 56px avatar</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton
        :src="profileUrl"
        :size="36"
        radius="10px"
        aria-label="Open Alex Lee's profile"
      />
      <span class="text-sm">Custom · 36px avatar</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton
        :src="profileUrl"
        :border-width="3"
        aria-label="Open Alex Lee's profile with a 3px outline"
      />
      <span class="text-sm">Custom · 3px outline</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton :src="profileUrl" disabled aria-label="Alex Lee's profile unavailable" />
      <span class="text-sm">Disabled</span>
    </div>
  </div>
</template>
```

  </template>
</DemoBlock>

## Interaction and accessibility

Hover and press feedback, including the ripple, appear over the avatar image and follow its shape. Keyboard focus adds a visible outline. Use Enter or Space to activate the focused button. Reduced-motion preferences suppress the ripple animation.

The component does not generate an accessible name. Supply `aria-label`, `aria-labelledby`, or another naming mechanism appropriate to the surrounding interface. The image uses an empty alternative so assistive technology does not announce the same person twice.

There is no built-in image-error fallback. Choose a placeholder `src` or handle the native image error in application code when a fallback is needed.

---

## API

### Props

<ApiTable :items="avatarButtonProps" />

### Native attributes and events

`class`, `style`, `id`, ARIA, `data-*`, native button attributes, and native events are forwarded to the root `<button>`. Use `type="submit"` or `type="reset"` explicitly when composing the component with a form. There are no component-specific slots or exposed methods.

### Public types

```ts
import type {
  MdvAvatarButtonProps,
  MdvAvatarButtonShape,
  MdvAvatarButtonSize,
} from '@mdv-ui/mdv'
```
