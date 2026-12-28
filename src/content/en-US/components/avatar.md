<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import type { ApiTableItem } from '@/components/docs/api-table.types'
import AvatarBasicDemo from '@/components/docs/demos/avatar/basic.vue'
import AvatarAppearanceDemo from '@/components/docs/demos/avatar/appearance.vue'

const avatarProps: ApiTableItem[] = [
  { name: "src", type: "string", description: "Required image URL. The image is centered and cropped to fill the avatar." },
  { name: "alt", type: "string", default: "''", description: "Text alternative for the image. An empty value makes it decorative." },
  { name: "size", type: "MdvAvatarSize", default: "'m'", description: "Avatar side length. Presets s, m, and l are 32px, 40px, and 56px. Numbers are pixels, and CSS lengths are accepted." },
  { name: "shape", type: "MdvAvatarShape", default: "'round'", description: "Round is circular, rounded uses the Material Design Vue small corner token, and square has right-angle corners." },
  { name: "radius", type: "number | string", description: "Overrides the shape preset. Numbers are pixels, and CSS border-radius values are accepted." },
]
</script>
# Avatar

Use `MdvAvatar` to represent a person or account in a member list, comment, or profile.

## Basic usage

Set `src` to display an image cropped to fill the avatar. The component renders a native `<img>`. You can choose a placeholder URL in your app when the profile has no image, and handle a failed request with `@error`.

<DemoBlock>
  <AvatarBasicDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { MdvAvatar } from '@mdv-ui/mdv'
import profileUrl from '@/assets/images/avatar-profile.png'
</script>

<template>
  <MdvAvatar :src="profileUrl" alt="Alex Lee" />
</template>
```

  </template>
</DemoBlock>

## Sizes and shapes

Choose `round`, `rounded`, or `square`. Override a preset with `radius`, and use `size` to set the visible side length. Numeric values are pixels, and CSS values such as `2.25rem` are also accepted.

<DemoBlock>
  <AvatarAppearanceDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { MdvAvatar } from '@mdv-ui/mdv'
import profileUrl from '@/assets/images/avatar-profile.png'
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <div class="grid justify-items-center gap-2">
      <MdvAvatar :src="profileUrl" size="s" />
      <span class="text-sm">Round · 32px</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatar :src="profileUrl" shape="rounded" />
      <span class="text-sm">Rounded · 40px</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatar :src="profileUrl" size="l" shape="square" />
      <span class="text-sm">Square · 56px</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatar :src="profileUrl" :size="36" radius="10px" />
      <span class="text-sm">Custom · 36px</span>
    </div>
  </div>
</template>
```

  </template>
</DemoBlock>

## Accessibility

Use `alt=""` or omit `alt` when the person’s name is already shown next to the avatar. Supply `alt` when the avatar needs to identify the person on its own. For actions, place the avatar inside a button or link with its own accessible name.

---

## API

### Props

<ApiTable :items="avatarProps" />

### Native attributes and events

Image attributes such as `loading` and `referrerpolicy` and native events such as `load` and `error` are forwarded to the image.

### Public types

```ts
import type { MdvAvatarProps, MdvAvatarShape, MdvAvatarSize } from '@mdv-ui/mdv'
```
