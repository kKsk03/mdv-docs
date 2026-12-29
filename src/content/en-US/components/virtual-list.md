<script setup lang="ts">
import ApiTable from '@/components/docs/ApiTable.vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DocsTable from '@/components/docs/DocsTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'
import BasicDemo from '@/components/docs/demos/virtualList/basic.vue'
import PaginationDemo from '@/components/docs/demos/virtualList/pagination.vue'

const listProps: ApiTableItem[] = [
  { name: 'items', type: 'readonly T[]', default: 'Required', description: 'All rows currently available to render. For paged data, append each response to the existing rows.' },
  { name: 'itemKey', type: 'KeyField | ((item: T) => string | number)', default: 'Required', description: 'A field name with string or number values, or a callback returning a key. Each row needs a unique key that stays stable when rows are inserted or reordered.' },
  { name: 'itemHeight', type: 'number', default: 'Required', description: 'The height shared by every row in CSS pixels. Pass a finite value greater than zero and choose content that fits that height.' },
  { name: 'hasMore', type: 'boolean', default: 'false', description: 'Enables requests for more rows. Set it to false once the server reaches the end.' },
  { name: 'loading', type: 'boolean', default: 'false', description: 'Marks the list as busy, suppresses load-more, and hides the empty slot while a request is in flight.' },
  { name: 'loadMoreThreshold', type: 'number', default: '200', description: 'Distance in CSS pixels from the bottom of the rows at which to request more. Negative values are treated as zero. Nonfinite values fall back to 200.' },
]

const listSlots: SlotTableItem[] = [
  { name: 'item', description: 'Required. Receives { item, index }, where index is zero-based in the full items array. Return a single list item, such as MdvListItem or a native li, so row positioning and accessibility attributes apply to it.' },
  { name: 'empty', description: 'Rendered when items is empty and loading is false. Use it for empty-state content.' },
  { name: 'footer', description: 'Rendered after the list, inside the same scroll viewport. Use it for a loading indicator or a retry action.' },
]
</script>
# Virtual List

Use `MdvVirtualList` for large datasets with a fixed row height. It renders the rows near the viewport while keeping the scroll range for every loaded row. For general list layouts and listbox selection, see [List](./list).

## Virtualize 10,000 rows

Give the scroll viewport a `height` or `max-height`, pass the shared row height through `item-height`, and supply a stable `item-key`. Use `aria-label` or `aria-labelledby` to name the focusable viewport. The example lets you jump between the first and last of 10,000 loaded records.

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

## Load more on scroll

Load the first page in your application. After rows arrive, `load-more` fires near their bottom when `has-more` is true and `loading` is false. If a short page leaves the viewport within the threshold, the list can request the next page without a scroll. The component suppresses repeated automatic requests at the same loaded row count. Keep the cursor and request state in your application, merge responses without duplicate row keys, and retry the failed cursor from your own action. Set `has-more` to false when there are no more pages. Change the Vue `:key` when switching queries to reset the viewport and the automatic request state.

The example simulates cursor pagination locally. The first page has three rows, so the second page loads automatically. Scroll near the end of the 23 loaded rows to see the third page fail once, then activate the retry icon to continue.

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

### Footer placement and size

Place `MdvLoadingIndicator` and `MdvIconButton` in `#footer` and show the control that matches the request state. Align both controls using `justify-start`, `justify-center`, or `justify-end` on the same flex wrapper. Set the indicator's `size` in CSS pixels and the icon button's `size` with a preset such as `s` or `m`. The demo starts centered and keeps the loading indicator and retry button named for assistive technology. See [Loading Indicator](./loading-indicator) and [Icon Button](./icon-button) for their full size APIs.

---

## API

### Props

<ApiTable :items="listProps" />

### Slots

<SlotsTable :items="listSlots" />

### Events

<DocsTable label="Virtual list events">

| Event | Payload | When it fires |
| --- | --- | --- |
| `load-more` | None | At least one row is loaded, more rows are available, loading is idle, and the viewport is within `load-more-threshold` of the last row. Repeated automatic requests at the same row count are suppressed. |

</DocsTable>

### Native attributes

`id`, `class`, `style`, accessible names, and native listeners apply to the outer scroll viewport. Bind a native `scroll` listener to observe scrolling. The inner list exposes its busy state and sets each rendered row's position and set size for assistive technology.
