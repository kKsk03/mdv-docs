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
