<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'
import ChoiceAppearanceDemo from '@/components/docs/demos/choice/appearance.vue'
import ChoiceSpacingDemo from '@/components/docs/demos/choice/spacing.vue'
import ChoiceFormDemo from '@/components/docs/demos/choice/form.vue'

const groupProps: ApiTableItem[] = [
  { name: 'modelValue', attribute: 'v-model', type: 'MdvChoiceModelValue', default: 'null', description: '当前已接受的选中值；未选择时为 null。受控父级应接受 update:modelValue 请求。' },
  { name: 'name', type: 'string', description: '原生单选框组名。设置后，已选且未禁用的值会进入 FormData。' },
  { name: 'label', type: 'string', default: "''", description: '可见组标签，渲染为 legend。label 插槽优先。' },
  { name: 'variant', type: "'filled' | 'tonal' | 'outlined'", default: "'filled'", description: '选中态样式。Filled 使用 color/on-color，tonal 使用配套容器色，outlined 使用透明底和主题色文字、描边。' },
  { name: 'shape', type: "'square' | 'round'", default: "'square'", description: 'Square 使用小圆角，round 使用两端全圆的药丸形。' },
  { name: 'color', type: 'MdvChoiceColor', default: "'primary'", description: '选中项的主题色或种子色。支持 primary、secondary、tertiary、success、warning、error、info，以及 #RGB／#RRGGBB。' },
  { name: 'spacing', type: 'MdvChoiceSpacing', default: "'standard'", description: '选项间距：compact（8px）、standard（12px 20px）、comfortable（20px 28px）、数字像素值或 CSS 长度。' },
  { name: 'disabled', type: 'boolean', default: 'false', description: '禁用组内所有选项，也遵循祖先 fieldset 的禁用状态。' },
  { name: 'required', type: 'boolean', default: 'false', description: '使用原生单选框校验，要求组内选择一个可用选项。' },
]
const choiceProps: ApiTableItem[] = [
  { name: 'value', type: 'MdvChoiceValue', description: '此选项必填的字符串或数字值。' },
  { name: 'label', type: 'string', default: "''", description: '可见标签文字。设置默认插槽时以插槽内容为准。' },
  { name: 'name', type: 'string', description: '脱离 ChoiceGroup 使用时的原生单选框名称；或在组未设置 name 时提供名称。' },
  { name: 'disabled', type: 'boolean', default: 'false', description: '禁用此选项，并从原生表单提交中排除。' },
  { name: 'required', type: 'boolean', default: 'false', description: '独立选项的原生必填状态。多选一时建议在组上设置 required。' },
]
const groupSlots: SlotTableItem[] = [
  { name: 'default', description: '放置 MdvChoice 子项，无插槽参数。' },
  { name: 'label', description: '替代可见 legend，无插槽参数。' },
]
const choiceSlots: SlotTableItem[] = [
  { name: 'default', description: '替代可见选项标签，无插槽参数。' },
]
</script>

# 分类选择

用 `MdvChoiceGroup` 和 `MdvChoice` 展示紧凑的单选分类入口。通过 `v-model` 绑定选中值。选择后的行为由业务决定，例如切换分类路由或请求对应的数据。

## 外观与颜色

`variant` 可选 `filled`、`tonal` 或 `outlined`，默认是 filled。`shape="round"` 使用两端全圆的药丸形，默认 square 使用小圆角。`color` 独立控制选中项配色，可与外观和形状组合。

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

Filled 使用选中主题色和对应的 on-color。Tonal 使用该颜色配套的容器色与 on-container。Outlined 保持透明底，选中项的文字和描边使用对应主题色。预设颜色随当前浅色、深色和动态主题变化。`#RGB` 或 `#RRGGBB` 种子色会为当前组生成局部配色，不修改页面主题。

## 间距

可选 `compact`、`standard`、`comfortable`，也可以直接传入自定义 CSS 间距。数字按像素处理。间距同时用于换行后的行距与列距。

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

## 表单与键盘

组使用包含原生 radio 的 `fieldset` 和 `legend`。设置 `name` 后，已选且未禁用的值会进入 `FormData`；在组上设置 `required` 可要求至少选择一个选项。原生表单重置会恢复组挂载时的模型值。方向键在可用选项间移动并选择，Home 和 End 分别选择首项和末项。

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

组通过 `update:modelValue` 发出请求的字符串或数字值。`MdvChoice` 使用原生 radio，并由可见标签包裹。组级 `name`、`form`、`disabled` 与 `required` 会应用到子单选框；单项的 `disabled` 只禁用该选项。没有可见标签时，请通过 ARIA 为组提供名称。

可从 `@mdv-ui/mdv` 导入 `MdvChoiceColor`、`MdvChoiceModelValue`、`MdvChoiceShape`、`MdvChoiceSpacing`、`MdvChoiceSpacingPreset`、`MdvChoiceValue` 和 `MdvChoiceVariant`。分类数据请求、筛选和路由变化由业务代码处理。
