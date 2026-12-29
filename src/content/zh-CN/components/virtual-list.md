<script setup lang="ts">
import ApiTable from '@/components/docs/ApiTable.vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DocsTable from '@/components/docs/DocsTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'
import BasicDemo from '@/components/docs/demos/virtualList/basic.vue'
import PaginationDemo from '@/components/docs/demos/virtualList/pagination.vue'

const listProps: ApiTableItem[] = [
  { name: 'items', type: 'readonly T[]', default: '必填', description: '当前已加载的全部条目。分页时，将新一页的数据追加到现有条目。' },
  { name: 'itemKey', type: 'KeyField | ((item: T) => string | number)', default: '必填', description: '值为字符串或数字的字段名，或返回键的回调。每条数据的键应唯一，插入或排序后仍应保持稳定。' },
  { name: 'itemHeight', type: 'number', default: '必填', description: '每一行共用的高度，单位为 CSS 像素。传入大于零的有限数值，并确保行内容能放进该高度。' },
  { name: 'hasMore', type: 'boolean', default: 'false', description: '允许触发下一页加载。服务器返回最后一页后设为 false。' },
  { name: 'loading', type: 'boolean', default: 'false', description: '将列表标记为忙碌，加载期间暂停触发 load-more 并隐藏 empty 插槽。' },
  { name: 'loadMoreThreshold', type: 'number', default: '200', description: '距离已加载条目末尾多少 CSS 像素时触发加载。负数按零处理，非有限值回退为 200。' },
]

const listSlots: SlotTableItem[] = [
  { name: 'item', description: '必填。接收 { item, index }，index 是条目在完整 items 数组中从零开始的索引。返回单个列表项，例如 MdvListItem 或原生 li，以接收行定位和无障碍属性。' },
  { name: 'empty', description: '在 items 为空且 loading 为 false 时渲染，可用于展示空状态。' },
  { name: 'footer', description: '在列表末尾、同一滚动视口内渲染，可放置加载指示器或重试操作。' },
]
</script>
# 虚拟列表

`MdvVirtualList` 适合展示大量等高条目。它只渲染视口附近的行，同时为所有已加载条目保留滚动空间。常规列表布局和列表选择见 [List](./list)。

## 虚拟渲染 10,000 行

用 `height` 或 `max-height` 限制滚动视口的高度，用 `item-height` 设置统一行高，再用 `item-key` 指定稳定的条目键。通过 `aria-label` 或 `aria-labelledby` 为可聚焦的视口命名。示例预载 10,000 条数据，可直接跳到首行或末行。

<DemoBlock>
  <BasicDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { useId } from 'vue'
import { MdvButton, MdvListItem, MdvVirtualList } from '@mdv-ui/mdv'

const listId = useId()
const items = Array.from({ length: 10_000 }, (_, index) => ({
  id: index + 1,
  title: `Record ${index + 1}`,
}))

function jump(where: 'start' | 'end') {
  const list = document.getElementById(listId)
  if (list) list.scrollTop = where === 'start' ? 0 : list.scrollHeight
}
</script>

<template>
  <div class="grid min-w-0 gap-4">
    <div class="flex flex-wrap gap-2">
      <MdvButton variant="outlined" @click="jump('start')">First row</MdvButton>
      <MdvButton variant="outlined" @click="jump('end')">Last row</MdvButton>
    </div>
    <MdvVirtualList
      :id="listId"
      :items="items"
      item-key="id"
      :item-height="56"
      aria-label="Local records"
      class="h-72 rounded-xl border border-mdv-outline-variant"
    >
      <template #item="{ item }">
        <MdvListItem :headline="item.title" />
      </template>
    </MdvVirtualList>
  </div>
</template>
```

  </template>
</DemoBlock>

## 滚动加载

首屏由业务代码主动加载。已有条目后，当接近列表末尾、`has-more` 为 `true` 且 `loading` 为 `false` 时，组件会触发 `load-more`。如果一页数据较少，视口仍在阈值内，即使没有滚动也会触发下一页。组件会抑制相同条数下的重复自动请求。业务代码维护游标与请求状态、合并并去重，失败后通过重试操作请求同一个游标。加载完最后一页后将 `has-more` 设为 `false`。切换查询时，更新 Vue 的 `:key` 可重置滚动位置和自动请求状态。

示例在本地模拟游标分页。第一页只有 3 条，第二页会自动补载。滚动到已加载的 23 条数据末尾附近，第三页会失败一次，点击重试图标即可继续。

<DemoBlock>
  <PaginationDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId } from 'vue'
import refreshIcon from '@iconify-icons/material-symbols/refresh'
import {
  MdvButton,
  MdvIcon,
  MdvIconButton,
  MdvListItem,
  MdvLoadingIndicator,
  MdvSelect,
  MdvVirtualList,
} from '@mdv-ui/mdv'
import type { MdvSelectValue } from '@mdv-ui/mdv'

const total = 60
const listId = useId()
const queryKey = ref(0)
const items = shallowRef<{ id: number; title: string }[]>([])
const nextCursor = ref<number | null>(0)
const hasMore = computed(() => nextCursor.value !== null)
const loading = ref(false)
const failed = ref(false)
let failOnce = true
let timer: ReturnType<typeof setTimeout> | undefined

const alignment = ref<MdvSelectValue | null>('center')
const indicatorSize = ref<MdvSelectValue | null>(32)
const retrySize = ref<MdvSelectValue | null>('s')
const alignmentOptions = [
  { label: 'Start', value: 'start' },
  { label: 'Center', value: 'center' },
  { label: 'End', value: 'end' },
]
const indicatorOptions = [
  { label: '32 px', value: 32 },
  { label: '48 px', value: 48 },
]
const retryOptions = [
  { label: 'Small', value: 's' },
  { label: 'Medium', value: 'm' },
]
const footerAlignment = computed(() => {
  if (alignment.value === 'start') return 'justify-start'
  if (alignment.value === 'end') return 'justify-end'
  return 'justify-center'
})

function loadNextPage() {
  const cursor = nextCursor.value
  if (cursor === null || loading.value) return
  loading.value = true
  failed.value = false

  // Simulate an API response and leave the cursor in place on failure.
  timer = setTimeout(() => {
    if (cursor === 23 && failOnce) {
      failed.value = true
      failOnce = false
    } else {
      const end = Math.min(cursor + (cursor === 0 ? 3 : 20), total)
      const page = Array.from({ length: end - cursor }, (_, index) => {
        const id = cursor + index + 1
        return { id, title: `Record ${id}` }
      })
      items.value = [...items.value, ...page]
      nextCursor.value = end === total ? null : end
    }
    loading.value = false
  }, 700)
}

function retry() {
  document.getElementById(listId)?.focus({ preventScroll: true })
  loadNextPage()
}

function restart() {
  clearTimeout(timer)
  items.value = []
  nextCursor.value = 0
  queryKey.value++
  failOnce = true
  loading.value = false
  loadNextPage()
}

onMounted(loadNextPage)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="grid min-w-0 gap-4">
    <div class="grid gap-3 sm:grid-cols-3">
      <MdvSelect v-model="alignment" label="Footer alignment" :options="alignmentOptions" full-width />
      <MdvSelect v-model="indicatorSize" label="Loading size" :options="indicatorOptions" full-width />
      <MdvSelect v-model="retrySize" label="Retry button size" :options="retryOptions" full-width />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <MdvButton variant="outlined" @click="restart">Restart demo</MdvButton>
      <p role="status" class="text-mdv-body-medium">{{ items.length }} of {{ total }} records</p>
    </div>
    <MdvVirtualList
      :id="listId"
      :key="queryKey"
      :items="items"
      item-key="id"
      :item-height="56"
      :has-more="hasMore"
      :loading="loading"
      aria-label="Paged records"
      class="h-72 rounded-xl border border-mdv-outline-variant"
      @load-more="loadNextPage"
    >
      <template #item="{ item }">
        <MdvListItem :headline="item.title" />
      </template>
      <template #footer>
        <div v-if="hasMore || loading || failed" class="flex min-h-20 items-center px-4" :class="footerAlignment">
          <MdvLoadingIndicator v-if="loading" :size="indicatorSize === 48 ? 48 : 32" label="Loading records" />
          <MdvIconButton
            v-else-if="failed"
            :size="retrySize === 'm' ? 'm' : 's'"
            variant="standard"
            aria-label="Retry loading records"
            @click="retry"
          >
            <MdvIcon :icon="refreshIcon" />
          </MdvIconButton>
        </div>
      </template>
    </MdvVirtualList>
  </div>
</template>
```

  </template>
</DemoBlock>

### 调整页脚位置和尺寸

将 `MdvLoadingIndicator` 和 `MdvIconButton` 放入 `#footer`，按请求状态显示对应控件。给共用的 flex 容器设置 `justify-start`、`justify-center` 或 `justify-end`，即可将两者对齐到起始侧、居中或结束侧。加载动画的 `size` 接收 CSS 像素数，重试按钮的 `size` 接收 `s`、`m` 等预设。示例默认居中，两个控件均带有无障碍名称。完整尺寸接口见 [Loading Indicator](./loading-indicator) 和 [Icon Button](./icon-button)。

---

## API

### 属性

<ApiTable :items="listProps" />

### 插槽

<SlotsTable :items="listSlots" />

### 事件

<DocsTable label="虚拟列表事件">

| 事件 | 参数 | 触发时机 |
| --- | --- | --- |
| `load-more` | 无 | 已有条目、还有下一页、当前未在加载，且视口距最后一行不超过 `load-more-threshold`。相同条数下会抑制重复自动请求。 |

</DocsTable>

### 原生属性

`id`、`class`、`style`、无障碍名称和原生事件监听器都应用到外层滚动视口。可以监听原生 `scroll` 事件。内部列表会标记忙碌状态，并为已渲染的行提供在列表中的位置和条目总数。
