<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import DocsTable from '@/components/docs/DocsTable.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'
import AppBarBasicDemo from '@/components/docs/demos/appBar/basic.vue'
import AppBarVariantDemo from '@/components/docs/demos/appBar/variant.vue'
import AppBarAppearanceDemo from '@/components/docs/demos/appBar/appearance.vue'
import AppBarAlignmentDemo from '@/components/docs/demos/appBar/alignment.vue'

const appBarProps: ApiTableItem[] = [
  { name: 'variant', type: "'small' | 'medium' | 'large'", default: "'small'", description: '应用栏尺寸。medium 和 large 为可收合的 Flexible 款。' },
  { name: 'appearance', type: "'default' | 'elevated' | 'bordered'", default: "'default'", description: 'default 无阴影和边框；elevated 随滚动渐显阴影；bordered 显示底部分隔线。' },
  { name: 'title', type: 'string', description: '默认标题，title 插槽可替换其内容。' },
  { name: 'subtitle', type: 'string', description: '默认副标题，subtitle 插槽可替换其内容。' },
  { name: 'collapsedTitle', type: 'string', description: 'Small 或收合后的简短标题。仅对默认标题生效，完整标题仍保留为可访问名称。' },
  { name: 'titleAlignment', type: "'start' | 'center'", default: "'start'", description: '按起始侧或整栏中心对齐标题，为两侧不对称操作预留空间。' },
  { name: 'headingLevel', type: '1 | 2 | 3 | 4 | 5 | 6', default: '1', description: '标题使用的原生标题等级。嵌入文章的演示应采用合适的较低等级。' },
  { name: 'scrollBehavior', type: 'MdvAppBarScrollBehavior', default: "'none'", description: 'none、pinned、exit-until-collapsed 或 enter-always，决定固定、收合与隐藏行为。' },
  { name: 'scrollTarget', type: 'MdvAppBarScrollTarget', description: 'Window、HTMLElement、选择器或返回目标的 getter。省略时关联当前 Scaffold 正文，否则使用 Window；显式目标未找到时不回退。' },
  { name: 'scrolled', type: 'boolean', description: '省略时自动推导。显式 false/true 固定滚动配色和可选阴影的起止状态，不改变收合、隐藏或滚动位置。' },
  { name: 'transparentOnScroll', type: 'boolean', default: 'false', description: '随滚动逐步透明，并淡出可选阴影；bordered 的底部分隔线保留。' },
]
const appBarSlots: SlotTableItem[] = [
  { name: 'leading', description: '起始侧操作，例如返回或导航图标按钮。接收 { scrolled, collapsed }。' },
  { name: 'title', description: '替换标题内容。接收 { scrolled, collapsed }，可根据收合状态调整内容。' },
  { name: 'subtitle', description: '替换副标题内容。接收 { scrolled, collapsed }。' },
  { name: 'actions', description: '尾部操作，可放图标按钮、文字按钮或菜单。接收 { scrolled, collapsed }。' },
  { name: 'image', description: '中、大款标题上方的品牌图像。接收 { scrolled, collapsed }；Small 不显示此插槽。' },
]
</script>
# 应用栏

用 `MdvAppBar` 展示页面标题、导航控件和常用操作。

## 基本用法

设置 `title`，将导航放在 `#leading`，其他操作放在 `#actions`。只有图标的按钮需要提供无障碍名称。

<DemoBlock>
  <AppBarBasicDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { ref } from 'vue'
import { MdvAppBar, MdvIcon, MdvIconButton } from '@mdv-ui/mdv'
import menu from '@iconify-icons/material-symbols/menu'
import favorite from '@iconify-icons/material-symbols/favorite-outline'

const message = ref('Choose an action.')
</script>

<template>
  <div class="grid gap-3">
    <MdvAppBar title="My library" :heading-level="3">
      <template #leading>
        <MdvIconButton variant="standard" aria-label="Open navigation" @click="message = 'Navigation requested.'">
          <MdvIcon :icon="menu" />
        </MdvIconButton>
      </template>
      <template #actions>
        <MdvIconButton variant="standard" aria-label="Show favorites" @click="message = 'Favorites requested.'">
          <MdvIcon :icon="favorite" />
        </MdvIconButton>
      </template>
    </MdvAppBar>
    <p class="text-sm text-mdv-on-surface-variant" role="status">{{ message }}</p>
  </div>
</template>
```

  </template>
</DemoBlock>

## 尺寸

用 `variant` 选择 `small`、`medium` 或 `large`。中型和大型应用栏可在滚动时收起到小型高度。

<DemoBlock>
  <AppBarVariantDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { MdvAppBar } from '@mdv-ui/mdv'
import type { MdvAppBarVariant } from '@mdv-ui/mdv'

const variants: MdvAppBarVariant[] = ['small', 'medium', 'large']
</script>

<template>
  <div class="grid gap-5">
    <div v-for="variant in variants" :key="variant" class="grid gap-2">
      <p class="text-sm text-mdv-on-surface-variant">{{ variant }}</p>
      <MdvAppBar :variant="variant" title="Weekend plans" subtitle="Make time for something new" :heading-level="3" />
    </div>
  </div>
</template>
```

  </template>
</DemoBlock>

<DocsTable label="应用栏高度">

| 尺寸 | 无副标题 | 有副标题 |
| --- | --- | --- |
| Small | 64px | 64px |
| Medium flexible | 112px | 136px |
| Large flexible | 120px | 152px |

</DocsTable>

## 外观

用 `appearance="elevated"` 在滚动时显示阴影，或用 `bordered` 添加分隔线。`scrolled` 只改变外观，不会改变布局或滚动位置。

<DemoBlock>
  <AppBarAppearanceDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { MdvAppBar } from '@mdv-ui/mdv'
import type { MdvAppBarAppearance } from '@mdv-ui/mdv'

const appearances: MdvAppBarAppearance[] = ['default', 'elevated', 'bordered']
</script>

<template>
  <div class="grid gap-6">
    <div v-for="appearance in appearances" :key="appearance" class="grid gap-2">
      <p class="text-sm text-mdv-on-surface-variant">{{ appearance }}</p>
      <MdvAppBar :appearance="appearance" title="My library" :scrolled="true" :heading-level="3" />
    </div>
  </div>
</template>
```

  </template>
</DemoBlock>

## 标题对齐

用 `title-alignment="center"` 将标题在整条应用栏中居中。

<DemoBlock>
  <AppBarAlignmentDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { MdvAppBar, MdvIcon, MdvIconButton } from '@mdv-ui/mdv'
import type { MdvAppBarTitleAlignment } from '@mdv-ui/mdv'
import arrowBack from '@iconify-icons/material-symbols/arrow-back'

const alignments: MdvAppBarTitleAlignment[] = ['start', 'center']
</script>

<template>
  <div class="grid gap-5">
    <div v-for="alignment in alignments" :key="alignment" class="grid gap-2">
      <p class="text-sm text-mdv-on-surface-variant">{{ alignment }}</p>
      <MdvAppBar title="My library" :title-alignment="alignment" :heading-level="3">
        <template #leading>
          <MdvIconButton variant="standard" aria-label="Go back">
            <MdvIcon :icon="arrowBack" />
          </MdvIconButton>
        </template>
      </MdvAppBar>
    </div>
  </div>
</template>
```

  </template>
</DemoBlock>

## 品牌图像

通过 `#image` 在中型或大型应用栏的标题上方展示品牌图像。小型应用栏可使用 `#title`。

## 滚动与 Scaffold

交互滚动示例和页面布局用法详见[应用栏布局](./app-bar-scaffold)。

<DocsTable label="应用栏滚动行为">

| 行为 | 说明 |
| --- | --- |
| `none` | 独立使用时保持普通文档布局；在 Scaffold 中仍位于正文上方，不收合、不隐藏。 |
| `pinned` | 固定在当前滚动区域顶部，保持可见。 |
| `exit-until-collapsed` | 中、大款随正文滚动收合为 Small，只有正文回到顶部附近才展开。 |
| `enter-always` | 向下滚动先收合再隐藏，反向滚动立即出现，静止时吸附到相近端点。 |

</DocsTable>

独立应用栏若需跟随局部滚动区域，可设置 `scroll-target`。

---

<span id="mdvappbar-api"></span>

## API

### 属性

<ApiTable :items="appBarProps" />

### Slots

<SlotsTable :items="appBarSlots" />

### 方法与原生属性

模板引用暴露 `element`（`header` 元素）与 `refresh()`（重新解析滚动目标并测量布局）。没有额外的组件事件或模型；`class`、`style`、`id`、ARIA 和原生事件透传到 `header`。

<span id="mdvappbarscaffold-api"></span>

Scaffold 的属性、插槽和暴露成员详见[应用栏布局](./app-bar-scaffold#api)。

## 类型

```ts
import type {
  MdvAppBarProps,
  MdvAppBarVariant,
  MdvAppBarAppearance,
  MdvAppBarTitleAlignment,
  MdvAppBarScrollBehavior,
  MdvAppBarScrollTarget,
  MdvAppBarSlotProps,
} from '@mdv-ui/mdv'
```
