<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import type { ApiTableItem } from '@/components/docs/api-table.types'
import AvatarButtonBasicDemo from '@/components/docs/demos/avatarButton/basic.vue'
import AvatarButtonAppearanceDemo from '@/components/docs/demos/avatarButton/appearance.vue'

const avatarButtonProps: ApiTableItem[] = [
  { name: 'src', type: 'string', description: '必填图片地址。图片居中裁切并填满头像区域。' },
  { name: 'size', type: 'MdvAvatarButtonSize', default: "'m'", description: '可见头像边长。s、m、l 分别为 32px、40px、56px。数字按像素处理，也支持 CSS 长度。按钮始终保留至少 48px 的交互区域。' },
  { name: 'shape', type: 'MdvAvatarButtonShape', default: "'round'", description: 'round 为圆形，rounded 使用 Material Design Vue 的小圆角令牌，square 为直角方形。' },
  { name: 'radius', type: 'number | string', description: '覆盖形状预设。数字按像素处理，也支持 CSS border-radius 值。' },
  { name: 'borderWidth', type: 'number | string', default: '2px', description: '设置头像描边宽度。数字按像素处理，也支持 CSS 长度。' },
  { name: 'type', type: 'MdvButtonType', default: "'button'", description: '原生按钮类型。默认值可避免意外提交表单。' },
  { name: 'disabled', type: 'boolean', default: 'false', description: '禁用按钮并阻止原生激活。' },
]
</script>

# 头像按钮

当头像本身是账户菜单、个人资料或其他头像相关操作的可见控件时，使用 `MdvAvatarButton`。它渲染为原生按钮，并复用 `MdvAvatar` 的形状和尺寸 API。

## 基本用法

通过 `aria-label` 或 `aria-labelledby` 提供无障碍名称。内部图片是装饰内容，因为按钮名称已经描述了操作。组件默认使用 `type="button"`，并将原生属性和事件透传到按钮。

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

## 尺寸与形状

用 `shape` 选择圆形 `round`、圆角方形 `rounded` 或直角方形 `square`。`radius` 可覆盖形状预设，`size` 用于设置可见头像的边长。数字按像素处理，也支持 `2.25rem` 等 CSS 值。描边默认为 2px，可通过 `borderWidth` 使用像素数字或 CSS 长度调整。无论使用哪种尺寸，按钮都至少保持 48px 的宽高，满足合适的触控区域。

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

## 交互与无障碍

悬停和按下时，状态反馈与涟漪会叠加在头像图片上，并沿头像形状裁切。键盘聚焦时会显示焦点轮廓，可按 Enter 或空格键激活按钮。用户偏好减少动态效果时，涟漪动画会关闭。

组件不会自动生成无障碍名称。请根据界面上下文提供 `aria-label`、`aria-labelledby` 或其他命名方式。图片使用空替代文本，避免辅助技术重复朗读人物信息。

组件不提供内置的图片加载失败回退。需要回退时，请在业务代码中选择占位 `src`，或处理原生图片错误事件。

---

## API

### 属性

<ApiTable :items="avatarButtonProps" />

### 原生属性与事件

`class`、`style`、`id`、ARIA、`data-*`、原生按钮属性和原生事件透传到根 `<button>`。在表单中使用时，如需提交或重置行为，请显式设置 `type="submit"` 或 `type="reset"`。组件没有专用插槽或暴露方法。

### 公共类型

```ts
import type {
  MdvAvatarButtonProps,
  MdvAvatarButtonShape,
  MdvAvatarButtonSize,
} from '@mdv-ui/mdv'
```
