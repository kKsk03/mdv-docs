<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'
import ChipButtonBasicDemo from '@/components/docs/demos/chipButton/basic.vue'
import ChipButtonSizesDemo from '@/components/docs/demos/chipButton/sizes.vue'
import ChipButtonStatesDemo from '@/components/docs/demos/chipButton/states.vue'

const chipButtonProps: ApiTableItem[] = [
  { name: 'size', type: "'standard' | 'compact' | MdvChipButtonLength", default: "'standard'", description: '标准尺寸、紧凑尺寸或可见 surface 高度。CSS 长度可使用 px、rem 等单位，数字按 px 处理；自定义高度不改变 48px 交互目标。' },
  { name: 'labelSize', type: 'MdvChipButtonLength', description: '设置标签字号，例如 12px、0.75rem 或数字 12（即 12px）。省略时采用尺寸预设；自定义 size 时默认使用 Standard 字级。' },
  { name: 'paddingInline', type: 'MdvChipButtonLength', description: '设置逻辑方向的左右内边距，例如 8px、0.5rem 或数字 8（即 8px）。省略时采用尺寸预设；自定义 size 时默认使用 16px。' },
  { name: 'border', type: 'boolean', default: 'true', description: '控制描边显示。两种设置下均保留键盘焦点环。' },
  { name: 'label', type: 'string', default: "''", description: '默认插槽未提供时显示的文字。' },
  { name: 'color', type: 'MdvChipButtonColor', description: '主题色、Material Design Vue 语义色或 #RGB/#RRGGBB 种子色；省略时使用 Assist 的默认颜色角色。' },
  { name: 'disabled', type: 'boolean', default: 'false', description: '禁用按钮或链接，并阻止调用方的激活事件。' },
  { name: 'href', type: 'string', description: '提供时渲染原生链接，包括空字符串；target、rel、download 等原生链接属性透传。' },
]
const chipButtonSlots: SlotTableItem[] = [
  { name: 'default', description: '可见标签；提供时优先于 label 属性。' },
  { name: 'leading', description: '前置装饰内容，隐藏于辅助技术且不可交互。' },
]
</script>

# 纸片按钮

用 `MdvChipButton` 展示独立的紧凑操作。它使用 Assist Chip 的主题角色与交互反馈，并通过独立样式和尺寸属性控制自身外观，不参与 `MdvChipSet` 的选择或删除行为。

## 基本用法

省略 `href` 时渲染 `type="button"` 的原生按钮。提供 `href` 后渲染原生链接，适合“找回密码”等导航入口。示例中的图标仅作装饰，无障碍名称来自可见标签。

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

## 尺寸

`standard` 为默认尺寸，可见 surface 高 32px，使用 Label Large、16px 水平内边距、18px 图标和 8px 图文间距。`compact` 将可见 surface 缩至 28px，使用 Label Medium、10px 水平内边距、14px 图标和 4px 间距。`size` 也可接收 CSS 长度或以 px 为单位的数字来指定可见 surface 高度，例如 `24px` 或 `24`。无论使用预设还是自定义高度，组件都保留 48px 高的交互目标。

`labelSize` 可用 CSS 长度或数字像素值设置标签字号，`paddingInline` 可设置逻辑方向的左右内边距。两者省略时使用对应尺寸预设；自定义 size 默认使用 Standard 字级和 16px 内边距。下面的示例将可见 surface 设为 `24px`、字号设为 `12px`、左右内边距设为 `8px`。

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

## 颜色与状态

省略 `color` 时保留 Assist 的中性色文字和主色前置图标。显式设置主题色或种子色后，文字、描边和图标使用对应强调色。`border` 默认为 `true`，设为 `false` 可隐藏描边；禁用状态仍使用统一中性配色。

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

### 插槽

<SlotsTable :items="chipButtonSlots" />

### 原生属性与可访问性

`class`、`style`、`id`、ARIA、`data-*`、原生事件和对应元素属性透传到按钮或链接。按钮固定为 `type="button"`，不会意外提交表单。若使用空标签或仅提供图标，请传入 `aria-label` 或 `aria-labelledby`。

禁用链接会移除 `href`，设置 `role="link"`、`aria-disabled="true"` 和 `tabindex="-1"`，并阻止调用方的激活监听。启用链接使用原生 Enter 导航；按钮保留浏览器原生 Enter／空格激活。组件提供 `focus(options?)` 与 `blur()`。

组件支持浅色、深色、局部主题、RTL、键盘焦点、强制颜色和减少动态效果。自定义尺寸时，建议保持足够的标签可读性；交互目标仍为 48px。

`MdvChipButtonColor`、`MdvChipButtonLength` 和 `MdvChipButtonSize` 均可从 `@mdv-ui/mdv` 导入。Compact 是 Material Design Vue 提供的紧凑扩展，标准外观采用 Assist Chip 的设计。[Material 3 Chip 规范](https://m3.material.io/components/chips/specs)
