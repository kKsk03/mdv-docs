<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import type { ApiTableItem } from '@/components/docs/api-table.types'
import AvatarBasicDemo from '@/components/docs/demos/avatar/basic.vue'
import AvatarAppearanceDemo from '@/components/docs/demos/avatar/appearance.vue'

const avatarProps: ApiTableItem[] = [
  { name: "src", type: "string", description: "必填图片地址。图片居中裁切并填满头像区域。" },
  { name: "alt", type: "string", default: "''", description: "图片的替代文本。空字符串表示装饰图片。" },
  { name: "size", type: "MdvAvatarSize", default: "'m'", description: "头像边长。s、m、l 分别为 32px、40px、56px。数字按像素处理，也支持 CSS 长度。" },
  { name: "shape", type: "MdvAvatarShape", default: "'round'", description: "round 为圆形，rounded 使用 Material Design Vue 的小圆角令牌，square 为直角方形。" },
  { name: "radius", type: "number | string", description: "覆盖形状预设。数字按像素处理，也支持 CSS border-radius 值。" },
]
</script>
# 头像

使用 `MdvAvatar` 表示成员列表、评论或个人资料中的人物或账户。

## 基础用法

用 `src` 提供图片，图片居中裁切并填满头像区域。组件渲染为原生 `<img>`。用户资料缺少图片时，可以在业务代码中选择占位图片地址。图片请求失败时，可以通过 `@error` 处理。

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

## 尺寸与形状

用 `shape` 选择圆形 `round`、圆角方形 `rounded` 或直角方形 `square`。`radius` 可覆盖预设圆角，`size` 用于设置可见头像的边长。数字按像素处理，也支持 `2.25rem` 等 CSS 值。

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

## 无障碍

头像旁已显示姓名时，可以设置 `alt=""` 或省略 `alt`。头像单独用于识别人物时，请通过 `alt` 提供姓名。需要点击或导航时，可把头像放进具备独立无障碍名称的按钮或链接中。

---

## API

### 属性

<ApiTable :items="avatarProps" />

### 原生属性和事件

支持透传 `loading`、`referrerpolicy` 等原生图片属性，以及 `load` 和 `error` 等原生事件。

### 公共类型

```ts
import type { MdvAvatarProps, MdvAvatarShape, MdvAvatarSize } from '@mdv-ui/mdv'
```
