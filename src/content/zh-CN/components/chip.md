<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DocsTable from '@/components/docs/DocsTable.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'
import ChipVariantDemo from '@/components/docs/demos/chip/variant.vue'
import ChipSelectionDemo from '@/components/docs/demos/chip/selection.vue'
import ChipIndependentDemo from '@/components/docs/demos/chip/independent.vue'
import ChipRemovalDemo from '@/components/docs/demos/chip/removal.vue'
import ChipAppearanceDemo from '@/components/docs/demos/chip/appearance.vue'
import ChipLayoutDemo from '@/components/docs/demos/chip/layout.vue'
import ChipFormDemo from '@/components/docs/demos/chip/form.vue'

const chipProps: ApiTableItem[] = [
  { name: 'variant', type: "'assist' | 'filter' | 'input' | 'suggestion' | 'static'", default: "'assist'", description: '纸片用途。Filter 默认可选择，Input 默认可删除，Static 用于展示文本。' },
  { name: 'shape', type: "'square' | 'round'", default: "'square'", description: 'square 使用默认的 8px 圆角，round 使用两端全圆的药丸形。' },
  { name: 'appearance', type: "'default' | 'tonal'", default: "'default'", description: 'default 沿用变体的默认外观，tonal 使用有色容器。' },
  { name: 'label', type: 'string', default: "''", description: '纸片的可见文字，有默认插槽时使用插槽内容。' },
  { name: 'elevated', type: 'boolean', default: 'false', description: '为 Assist、Filter、Suggestion 增加阴影，可与 tonal 组合。' },
  { name: 'color', type: 'MdvChipColor', description: '支持 primary、secondary、tertiary、success、warning、error、info 或 #RGB／#RRGGBB 种子色。填色省略时用 primary，默认外观省略时沿用变体颜色角色。' },
  { name: 'value', type: 'string | number', description: 'ChipSet 单选/多选模式中 Filter 的唯一选值。' },
  { name: 'selected', attribute: 'v-model:selected', type: 'boolean', default: '省略时内部 false', description: 'Filter/Input 选中状态；传入后受控。由 ChipSet 接管 Filter 选择时应省略。' },
  { name: 'selectable', type: 'boolean', default: 'filter: true; input: false', description: '允许 Filter 或 Input 的主操作切换选中。removeOnly 会关闭选择。' },
  { name: 'removable', type: 'boolean', default: 'input: true; filter: false', description: '为 Filter 或 Input 启用删除操作。' },
  { name: 'removeOnly', type: 'boolean', default: 'false', description: '可删除 Input 整颗只作为一个删除操作和焦点目标，不再提供独立主操作及选中状态。' },
  { name: 'removeLabel', type: 'string', description: '删除操作的无障碍名称。省略时组件没有可供读屏的删除文案。' },
  { name: 'disabled', type: 'boolean', default: 'false', description: '禁用交互纸片的主体和删除操作，也受 ChipSet 的禁用控制。静态纸片保持原有展示。' },
  { name: 'href', type: 'string', description: '为 Assist 或 Suggestion 启用原生链接。其他变体会忽略该值并在开发环境提示。' },
]
const setProps: ApiTableItem[] = [
  { name: 'modelValue', attribute: 'v-model', type: 'MdvChipSetModelValue', default: 'null', description: '已接受选值：单选为单值/null，多选为数组。未绑定模型时内部管理更新。' },
  { name: 'selection', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'None 只负责布局和焦点；单选/多选接管具有唯一 value 的可选择 Filter。' },
  { name: 'label', type: 'string', default: "''", description: '可见组标签和可访问名称来源；label 插槽替代其文字。' },
  { name: 'disabled', type: 'boolean', default: 'false', description: '禁用所有子纸片操作。' },
  { name: 'scrollable', type: 'boolean', default: 'false', description: '使用单行水平滚动替代自动换行；键盘导航时显露目标。' },
]
const chipSlots: SlotTableItem[] = [
  { name: 'default', description: '自定义可见标签，接收 { selected }。用 removeLabel 单独命名删除操作。' },
  { name: 'leading', description: '前置装饰图标，接收 { selected }；Filter 选中时替换为内置勾选符号。' },
  { name: 'avatar', description: '仅 Input 的 24px 圆形内容，优先于 leading；接收 { selected }。' },
  { name: 'trailing', description: '可删除 Filter/Input 的删除图标替换，或不可删除 Filter/Input 的末端装饰；接收 { selected }，删除语义仍由组件管理。' },
]
const setSlots: SlotTableItem[] = [
  { name: 'default', description: 'MdvChip 子项，无插槽参数。' },
  { name: 'label', description: '替代可见组标签，无插槽参数。' },
]
</script>
# 纸片

用 `MdvChip` 展示紧凑的操作、筛选项、建议或标签，用 `MdvChipSet` 组织相关纸片。需要自定义尺寸的独立操作时，请用[纸片按钮](./chip-button)。

## 用途与变体

Assist 用于操作，Filter 用于筛选条件，Input 用于已输入的内容，Suggestion 用于建议回复或操作。Material Design Vue 扩展了 `variant="static"`，可展示标签、状态或简短数据。静态纸片将文字渲染在普通的 `<span>` 中，读屏软件可以读取。静态纸片跳过键盘焦点和选择，也没有悬停、按压或波纹反馈。

<DemoBlock>
  <ChipVariantDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { ref } from 'vue'
import { MdvButton, MdvChip, MdvChipSet, MdvIcon } from '@mdv-ui/mdv'
import calendar from '@iconify-icons/material-symbols/calendar-month-outline'

const selected = ref(false)
const attached = ref(true)
const message = ref('Try an action, a filter, or a removable input chip.')
</script>

<template>
  <div class="grid gap-4">
    <MdvChipSet label="Chip variants">
      <MdvChip label="Add to calendar" @click="message = 'Added to your calendar.'">
        <template #leading><MdvIcon :icon="calendar" /></template>
      </MdvChip>
      <MdvChip variant="suggestion" label="Sounds good" @click="message = 'Reply: Sounds good.'" />
      <MdvChip v-model:selected="selected" variant="filter" label="Unread" />
      <MdvChip v-if="attached" variant="input" label="Design notes" remove-label="Remove Design notes" @click="message = 'Opened Design notes.'" @remove="attached = false" />
      <MdvChip variant="static" label="Published" />
    </MdvChipSet>
    <MdvButton v-if="!attached" variant="text" @click="attached = true">Restore attachment</MdvButton>
    <p class="text-sm text-mdv-on-surface-variant" role="status">{{ message }} · Unread: {{ selected }}</p>
  </div>
</template>
```

  </template>
</DemoBlock>

## 组选择

将 ChipSet 的 `selection` 设为 `single` 或 `multiple`，绑定 `v-model`，并为每个可选筛选项设置唯一的 `value`。请为分组提供名称。

Tab 从单个操作进入纸片组。左右方向键在各操作间移动，跳过静态和禁用项。Home 和 End 移到首尾操作，空格或 Enter 激活当前操作。只有静态纸片的组会跳过 Tab 导航。

<DemoBlock>
  <ChipSelectionDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { ref } from 'vue'
import { MdvChip, MdvChipSet, MdvIcon } from '@mdv-ui/mdv'
import type { MdvChipSetModelValue } from '@mdv-ui/mdv'
import image from '@iconify-icons/material-symbols/image-outline'

const single = ref<MdvChipSetModelValue>('all')
const multiple = ref<MdvChipSetModelValue>(['images'])
</script>

<template>
  <div class="grid gap-4">
    <MdvChipSet v-model="single" selection="single" label="Content type">
      <MdvChip variant="filter" value="all" label="All" />
      <MdvChip variant="filter" value="articles" label="Articles" />
      <MdvChip variant="filter" value="images" label="Images">
        <template #leading><MdvIcon :icon="image" /></template>
      </MdvChip>
      <MdvChip variant="filter" value="unavailable" label="Unavailable" disabled />
    </MdvChipSet>
    <MdvChipSet v-model="multiple" selection="multiple" label="Additional filters">
      <MdvChip variant="filter" value="images" label="Images" />
      <MdvChip variant="filter" value="videos" label="Videos" />
      <MdvChip variant="filter" value="recent" label="Recent" />
    </MdvChipSet>
    <p class="break-words text-sm text-mdv-on-surface-variant" role="status">Single: {{ JSON.stringify(single) }} · Multiple: {{ JSON.stringify(multiple) }}</p>
  </div>
</template>
```

  </template>
</DemoBlock>

<DemoBlock>
  <ChipIndependentDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { ref } from 'vue'
import { MdvChip, MdvChipSet } from '@mdv-ui/mdv'

const saved = ref(false)
const person = ref(false)
</script>

<template>
  <div class="grid gap-4">
    <MdvChipSet label="Independent selections">
      <MdvChip v-model:selected="saved" variant="filter" label="Saved only" />
      <MdvChip v-model:selected="person" variant="input" label="Alex" selectable :removable="false">
        <template #avatar>
          <span class="grid size-full place-items-center bg-mdv-primary-container text-xs text-mdv-on-primary-container">AL</span>
        </template>
        <template #default="{ selected }">Alex{{ selected ? ' (selected)' : '' }}</template>
      </MdvChip>
    </MdvChipSet>
    <p class="text-sm text-mdv-on-surface-variant" role="status">Saved only: {{ saved }} · Alex: {{ person }}</p>
  </div>
</template>
```

  </template>
</DemoBlock>

## 删除已输入内容

收到 `remove` 后从数据中删除对应项。使用稳定的 Vue `key`，让分组能将焦点移到其他项。

<DemoBlock>
  <ChipRemovalDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { ref } from 'vue'
import { MdvButton, MdvCheckbox, MdvChip, MdvChipSet } from '@mdv-ui/mdv'

const initial = ['Design', 'Review', 'Release']
const tags = ref([...initial])
const removeOnly = ref(false)
const message = ref('Open a tag, or remove it with its separate action.')

function remove(tag: string) {
  tags.value = tags.value.filter(item => item !== tag)
  message.value = `Removed ${tag}.`
}
</script>

<template>
  <div class="grid gap-4">
    <MdvCheckbox v-model="removeOnly" label="Make the whole chip remove only" />
    <MdvChipSet label="Project tags">
      <MdvChip v-for="tag in tags" :key="tag" variant="input" :label="tag" :remove-only="removeOnly" :remove-label="`Remove ${tag}`" @click="message = `Opened ${tag}.`" @remove="remove(tag)" />
      <span v-if="!tags.length" class="text-sm text-mdv-on-surface-variant">All tags removed.</span>
    </MdvChipSet>
    <MdvButton class="justify-self-start" variant="text" @click="tags = [...initial]; message = 'Tags restored.'">Restore tags</MdvButton>
    <p class="text-sm text-mdv-on-surface-variant" role="status">{{ message }}</p>
  </div>
</template>
```

  </template>
</DemoBlock>

## 外观与颜色

设置 `shape="round"` 可得到两端全圆的药丸形。默认的 `square` 使用 8px 圆角。形状、用途和填色可独立组合。

`appearance="tonal"` 使用 `*-container` 背景和对应的 `on-*-container` 文字与图标色。默认用 `primary`，可用 `color` 指定主题色或十六进制种子色。主题色跟随当前浅色或深色配色，十六进制种子色生成独立的浅深色。Assist、Filter 和 Suggestion 可同时设置 `tonal` 和 `elevated`，为填色外观加上阴影。

填色的 Filter 或 Input 选中后使用对应的主题强调色与 `on-*` 颜色。Filter 还会显示勾选标记，并通过 `aria-pressed` 传达选中状态。禁用的填色纸片使用中性色。

切换 **Announcements** 和 **With images**，可以对比 Filter 的两种过渡。没有前置图标时，勾选区域带回弹地展开或收起。有前置图标时，勾选标记和图标在固定宽度内缩放切换。两种过渡都遵循系统的减少动态效果设置。在 **Release filters** 内按左右方向键可在两个可用操作之间移动。

<DemoBlock>
  <ChipAppearanceDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { MdvChip, MdvChipSet, MdvIcon } from '@mdv-ui/mdv'
import type { MdvChipColor } from '@mdv-ui/mdv'
import image from '@iconify-icons/material-symbols/image-outline'

const colors: MdvChipColor[] = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'error', 'info', '#006c4c']
</script>

<template>
  <div class="grid gap-4">
    <MdvChipSet label="Release filters">
      <MdvChip variant="filter" shape="round" appearance="tonal" color="tertiary" label="Announcements" />
      <MdvChip variant="static" shape="round" appearance="tonal">Published</MdvChip>
      <MdvChip variant="static" shape="round" appearance="tonal" color="secondary">128 results</MdvChip>
      <MdvChip variant="static" shape="round" appearance="tonal" color="tertiary">Scheduled</MdvChip>
      <MdvChip variant="filter" shape="round" appearance="tonal" label="Archived" disabled />
      <MdvChip variant="filter" label="With images">
        <template #leading><MdvIcon :icon="image" /></template>
      </MdvChip>
    </MdvChipSet>
    <MdvChipSet label="Theme roles and a local seed">
      <MdvChip variant="filter" shape="round" appearance="tonal" label="Featured" elevated />
      <MdvChip v-for="color in colors" :key="color" variant="filter" shape="round" appearance="tonal" :label="color" :color="color" />
    </MdvChipSet>
  </div>
</template>
```

  </template>
</DemoBlock>

## 换行与滚动

ChipSet 默认换行。使用 `scrollable` 可保持单行并横向滚动。

<DemoBlock>
  <ChipLayoutDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { ref } from 'vue'
import { MdvCheckbox, MdvChip, MdvChipSet } from '@mdv-ui/mdv'
import type { MdvChipSetModelValue } from '@mdv-ui/mdv'

const scrollable = ref(false)
const disabled = ref(false)
const selected = ref<MdvChipSetModelValue>(['Design'])
const topics = ['Design', 'Research', 'Engineering', 'Accessibility', 'Typography', 'Motion', 'Color', 'Layouts']
</script>

<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap gap-x-6 gap-y-2">
      <MdvCheckbox v-model="scrollable" label="Keep chips on one scrollable line" />
      <MdvCheckbox v-model="disabled" label="Disable the set" />
    </div>
    <MdvChipSet v-model="selected" selection="multiple" label="Browse topics" :scrollable="scrollable" :disabled="disabled">
      <MdvChip v-for="topic in topics" :key="topic" variant="filter" :value="topic" :label="topic" />
    </MdvChipSet>
    <p class="break-words text-sm text-mdv-on-surface-variant" role="status">Topics: {{ JSON.stringify(selected) }}</p>
  </div>
</template>
```

  </template>
</DemoBlock>

## 表单组合

应用可以自行提交 ChipSet 模型，也可以为每个选中值添加一个带 `name` 的隐藏输入。处理表单的 `reset` 事件可恢复初始选择。若组内按钮被原生 `fieldset` 禁用，重新启用该字段集后，纸片组会恢复 Tab 入口。

<DemoBlock>
  <ChipFormDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { computed, ref } from 'vue'
import { MdvButton, MdvChip, MdvChipSet } from '@mdv-ui/mdv'
import type { MdvChipSetModelValue } from '@mdv-ui/mdv'

const topics = ref<MdvChipSetModelValue>(['design'])
const values = computed(() => Array.isArray(topics.value) ? topics.value : [])
const result = ref('Selected chips are submitted through explicit hidden inputs.')

function submit(event: Event) {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  result.value = JSON.stringify({ topic: data.getAll('topic') })
}

function reset() {
  topics.value = ['design']
  result.value = 'Form reset by the application.'
}
</script>

<template>
  <form class="grid gap-4" @submit.prevent="submit" @reset="reset">
    <MdvChipSet v-model="topics" selection="multiple" label="Newsletter topics">
      <MdvChip variant="filter" value="design" label="Design" />
      <MdvChip variant="filter" value="engineering" label="Engineering" />
      <MdvChip variant="filter" value="research" label="Research" />
    </MdvChipSet>
    <input v-for="value in values" :key="value" type="hidden" name="topic" :value="value" />
    <div class="flex flex-wrap gap-3">
      <MdvButton type="submit">Submit</MdvButton>
      <MdvButton type="reset" variant="outlined">Reset</MdvButton>
    </div>
    <p class="break-words text-sm text-mdv-on-surface-variant" role="status">{{ result }}</p>
  </form>
</template>
```

  </template>
</DemoBlock>

---

## API

### MdvChip 属性

<ApiTable :items="chipProps" />

### MdvChip 插槽

<SlotsTable :items="chipSlots" />

### MdvChipSet 属性

<ApiTable :items="setProps" />

### MdvChipSet 插槽

<SlotsTable :items="setSlots" />

### 事件与方法

<DocsTable label="纸片与纸片组事件" min-width="34rem">

| 组件 | 事件 | 参数 |
| --- | --- | --- |
| Chip | `update:selected` | `boolean`，独立 Filter/Input 选择请求。 |
| Chip | `remove` | 原始 `MouseEvent` 或 `KeyboardEvent`，由应用处理删除请求。 |
| ChipSet | `update:modelValue` | `MdvChipSetModelValue`，请求父级接受新的组选值。 |
| Chip | 主操作原生 `click` 及键盘/指针事件 | 主按钮/链接上的原始事件，删除使用上方独立事件。 |

</DocsTable>

两个组件均暴露 `focus(options?: FocusOptions)` 和 `blur()`。Chip 聚焦主操作，静态纸片忽略该调用。ChipSet 聚焦记忆中的可用操作，空组时聚焦容器。`blur()` 只移除该纸片或组拥有的焦点。

### 原生属性与公共类型

Chip 的 `class`、`style`、`dir`、`lang`、`hidden` 应用于外层。`id`、ARIA 和 `data-*` 应用于主体按钮、链接或静态 `<span>`。主操作的原生监听器应用于按钮或链接，双操作纸片的删除由 `remove` 与 `remove-label` 管理。ChipSet 的属性与监听器应用于 toolbar 容器。

```ts
import type {
  MdvChipVariant,
  MdvChipShape,
  MdvChipAppearance,
  MdvChipColor,
  MdvChipValue,
  MdvChipSetSelection,
  MdvChipSetModelValue,
} from '@mdv-ui/mdv'
```

`MdvChipValue` 为 `string | number`，`MdvChipSetModelValue` 为单值、值数组或 `null`。当前包没有导出独立的 Chip/ChipSet 属性接口。
