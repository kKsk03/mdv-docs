<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import AppBarScaffoldEmbeddedDrawerDemo from '@/components/docs/demos/appBarScaffold/embeddedDrawer.vue'
import AppBarScaffoldScrollDemo from '@/components/docs/demos/appBarScaffold/scroll.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'

const scaffoldProps: ApiTableItem[] = [
  { name: 'contentAttrs', type: 'HTMLAttributes', description: 'Native attributes and events for the content scroll region. Its default role is region and its tabindex is 0; no accessible name is generated automatically. Use aria-label or aria-labelledby when the region needs a name.' },
  { name: 'embeddedDrawer', type: 'boolean', default: 'false', description: 'Enables the desktop embedded layout at viewport widths of 768px and above when a standard Drawer immediately precedes the Scaffold.' },
  { name: 'embeddedDrawerMarginBlock', type: 'number | string', default: '8px', description: 'Sets the margin on both block edges of the embedded page.' },
  { name: 'embeddedDrawerMarginInline', type: 'number | string', default: '8px', description: 'Sets the inline-end margin of the embedded page. Also sets the inline-start margin when the standard Drawer is closed and no adjacent standard Rail is visible.' },
  { name: 'embeddedDrawerRadius', type: 'number | string', default: 'extra-large shape token (28px by default)', description: 'Sets the embedded page’s border radius. String values accept standard CSS border-radius syntax.' },
]
const scaffoldSlots: SlotTableItem[] = [
  { name: 'appbar', description: 'One MdvAppBar, optionally through a wrapper component. Automatically follows this Scaffold content scroll area.' },
  { name: 'default', description: 'Content. Does not automatically add a main landmark or content padding. The scroll region has no implicit accessible name.' },
]
</script>
# App Bar Scaffold

`MdvAppBarScaffold` lays out an [App Bar](./app-bar) above its own scrolling content. Use it for an application shell or a pane with independent scrolling.

## Basic usage

Put one `MdvAppBar` in `#appbar` and the page in the default slot. The bar follows the Scaffold’s scroll region automatically. Give the Scaffold a definite height, or use `flex-1 min-h-0` inside a flex column that already has a definite height.

<DemoBlock>
  <AppBarScaffoldScrollDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { MdvAppBar, MdvAppBarScaffold, MdvButton, MdvCheckbox, MdvSelect } from '@mdv-ui/mdv'
import type { MdvSelectValue } from '@mdv-ui/mdv'

const behavior = ref<MdvSelectValue | null>('exit-until-collapsed')
const transparent = ref(false)
const scaffold = useTemplateRef<InstanceType<typeof MdvAppBarScaffold>>('scaffold')
const behaviors = [
  { value: 'none', label: 'None' },
  { value: 'pinned', label: 'Pinned' },
  { value: 'exit-until-collapsed', label: 'Exit until collapsed' },
  { value: 'enter-always', label: 'Enter always' },
]
const scrollBehaviors = ['none', 'pinned', 'exit-until-collapsed', 'enter-always'] as const
const scrollBehavior = () => scrollBehaviors.find(value => value === behavior.value) ?? 'none'

function backToTop() {
  scaffold.value?.contentElement?.scrollTo({
    top: 0,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
</script>

<template>
  <div class="grid min-w-0 gap-4">
    <div class="flex flex-wrap items-center gap-3">
      <MdvSelect v-model="behavior" label="Scroll behavior" :options="behaviors" />
      <MdvCheckbox v-model="transparent" label="Transparent on scroll" />
      <MdvButton variant="outlined" @click="backToTop">Back to top</MdvButton>
    </div>
    <MdvAppBarScaffold
      ref="scaffold"
      class="h-80 rounded-mdv-large border border-mdv-outline-variant bg-mdv-surface-container-low"
      :content-attrs="{ 'aria-label': 'App Bar demo content' }"
    >
      <template #appbar>
        <MdvAppBar
          variant="large"
          appearance="elevated"
          title="Weekend adventures"
          collapsed-title="Adventures"
          subtitle="Scroll the content below"
          :heading-level="3"
          :scroll-behavior="scrollBehavior()"
          :transparent-on-scroll="transparent"
        >
          <template #actions="{ collapsed }">
            <MdvButton variant="text" @click="backToTop">{{ collapsed ? 'Top' : 'Back to top' }}</MdvButton>
          </template>
        </MdvAppBar>
      </template>
      <div class="grid gap-4 p-4">
        <div v-for="index in 12" :key="index" class="rounded-mdv-medium bg-mdv-surface p-4">
          <p class="font-medium">Destination {{ index }}</p>
          <p class="mt-2 text-sm text-mdv-on-surface-variant">Scroll here to explore the App Bar behavior.</p>
        </div>
      </div>
    </MdvAppBarScaffold>
  </div>
</template>
```

  </template>
</DemoBlock>

Scroll inside the preview to compare the [App Bar scroll behaviors](./app-bar#scrolling-and-scaffold). The scrollbar starts below the bar. The scroll region grows as the bar collapses or hides, while the page keeps its scroll position.

## Standard Drawer layout

Place a Standard [Navigation Drawer](./navigation-drawer) immediately before the Scaffold in the same horizontal flex wrapper. The default layout extends the App Bar’s background behind the Drawer’s rounded corners. The Scaffold’s content is transparent, so the wrapper supplies the page background. Use `bg-mdv-surface` for the page surface.

## Desktop embedded Drawer

Set `embedded-drawer` on the Scaffold. At **768px viewport width and above**, the corners on the Drawer’s page-facing side become square. The App Bar and content form a single rounded page on `surface`, while the Drawer and wrapper use `surface-container`. The page leaves 8px on both block edges and at the inline end by default. Its radius follows the theme’s extra-large shape token, which defaults to 28px.

Set `embedded-drawer-margin-block`, `embedded-drawer-margin-inline`, and `embedded-drawer-radius` to customize the embedded page. Numbers are pixels, including `0`. Margin strings accept non-negative CSS lengths or percentages, such as `1rem` or `2%`. The radius accepts CSS `border-radius` values such as `16px 24px`.

As the Drawer closes, its icons and text stay in place while the page slides over them. Opening reverses the motion and reveals them. The layout mirrors in RTL and honors reduced-motion preferences.

With a Drawer alone, the closed page uses the same inline margin at the start edge. To pair it with a standard [Navigation Rail](./navigation-rail), place the Rail immediately before the Drawer. The closed page then sits flush against the Rail. Use `v-if` or `hidden` to remove the Rail from the layout.

The example chooses its navigation by viewport width. Below 768px, the Scaffold uses the standard page shape.

- **1200px and above** shows the Rail and embedded Drawer. Use **Drawer open** to try the animation and **Show navigation rail** to compare the closed spacing.
- **600px to 1199px** shows the Rail. Use the App Bar menu to open the [Modal Drawer](./navigation-drawer#responsive-layout).
- **Below 600px** shows the App Bar menu for navigation.

On desktop, edit **Block margin (px)**, **Inline margin (px)**, and **Page radius (px)** to try the sizing props. Clear a field to restore its default. The example remembers the desktop Drawer setting and size values when you resize. Scroll the workspace horizontally if it is wider than the preview.

<DemoBlock>
  <AppBarScaffoldEmbeddedDrawerDemo />
  <template #source>

```vue:line-numbers
<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useId, useTemplateRef } from 'vue'
import {
  MdvAppBar,
  MdvAppBarScaffold,
  MdvCheckbox,
  MdvIcon,
  MdvIconButton,
  MdvModalNavigationDrawer,
  MdvNavigationDrawer,
  MdvNavigationDrawerItem,
  MdvNavigationRail,
  MdvNavigationRailItem,
  MdvTextField,
} from '@mdv-ui/mdv'
import inbox from '@iconify-icons/material-symbols/inbox'
import bookmark from '@iconify-icons/material-symbols/bookmark-outline'
import home from '@iconify-icons/material-symbols/home'
import menu from '@iconify-icons/material-symbols/menu'

const preview = useTemplateRef<HTMLElement>('preview')
const id = useId()
const menuId = `mail-folders-menu-${id}`
const drawerId = `mail-folders-drawer-${id}`
const modalId = `mail-folders-dialog-${id}`
const isDesktop = ref(false)
const canShowRail = ref(false)
const drawerOpen = ref(true)
const showRail = ref(true)
const modalOpen = ref(false)
const blockMargin = ref<string | number>('')
const inlineMargin = ref<string | number>('')
const pageRadius = ref<string | number>('')
const destinations = [
  { label: 'Inbox', icon: inbox },
  { label: 'Saved', icon: bookmark },
]
const destination = ref('Inbox')
let desktopQuery: MediaQueryList | undefined
let railQuery: MediaQueryList | undefined

async function syncViewport() {
  const root = preview.value
  const focused = root?.ownerDocument.activeElement
  const restoreFocus = focused instanceof HTMLElement && root?.contains(focused)

  isDesktop.value = desktopQuery?.matches ?? false
  canShowRail.value = railQuery?.matches ?? false
  if (isDesktop.value) modalOpen.value = false

  // Move focus to the menu when resizing hides the focused navigation control.
  if (restoreFocus) {
    await nextTick()
    if (!focused.isConnected || focused.closest('[hidden], [inert]')) {
      root?.ownerDocument.getElementById(menuId)?.focus({ preventScroll: true })
    }
  }
}

onMounted(() => {
  desktopQuery = window.matchMedia('(min-width: 1200px)')
  railQuery = window.matchMedia('(min-width: 600px)')
  desktopQuery.addEventListener('change', syncViewport)
  railQuery.addEventListener('change', syncViewport)
  void syncViewport()
})

onBeforeUnmount(() => {
  desktopQuery?.removeEventListener('change', syncViewport)
  railQuery?.removeEventListener('change', syncViewport)
})

function pixelValue(value: string | number) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined
}

function toggleDrawer() {
  if (isDesktop.value) drawerOpen.value = !drawerOpen.value
  else modalOpen.value = !modalOpen.value
}
</script>

<template>
  <div ref="preview" class="grid gap-4">
    <div v-if="isDesktop" class="grid gap-3">
      <div class="flex flex-wrap gap-x-6 gap-y-2">
        <MdvCheckbox v-model="drawerOpen" label="Drawer open" />
        <MdvCheckbox v-model="showRail" label="Show navigation rail" />
      </div>
      <div class="grid gap-3 sm:grid-cols-3">
        <MdvTextField
          v-model.number="blockMargin"
          label="Block margin (px)"
          type="number"
          min="0"
          step="any"
          placeholder="8"
          full-width
        />
        <MdvTextField
          v-model.number="inlineMargin"
          label="Inline margin (px)"
          type="number"
          min="0"
          step="any"
          placeholder="8"
          full-width
        />
        <MdvTextField
          v-model.number="pageRadius"
          label="Page radius (px)"
          type="number"
          min="0"
          step="any"
          placeholder="28"
          full-width
        />
      </div>
    </div>

    <div class="overflow-x-auto rounded-mdv-large" role="region" aria-label="Embedded drawer workspace" :tabindex="isDesktop ? 0 : undefined">
      <div class="flex h-80 overflow-hidden bg-mdv-surface" :class="{ 'min-w-[30rem]': isDesktop }">
        <MdvNavigationRail v-if="canShowRail && (!isDesktop || showRail)" aria-label="Primary navigation">
          <MdvNavigationRailItem label="Mail" active @click="destination = 'Inbox'">
            <template #icon><MdvIcon :icon="home" /></template>
          </MdvNavigationRailItem>
        </MdvNavigationRail>
        <MdvNavigationDrawer
          :id="drawerId"
          :model-value="isDesktop && drawerOpen"
          width="224px"
          aria-label="Mail folders"
          @update:model-value="drawerOpen = $event"
        >
          <MdvNavigationDrawerItem
            v-for="item in destinations"
            :key="item.label"
            :label="item.label"
            :active="destination === item.label"
            @click="destination = item.label"
          >
            <template #icon><MdvIcon :icon="item.icon" /></template>
          </MdvNavigationDrawerItem>
        </MdvNavigationDrawer>
        <MdvAppBarScaffold
          embedded-drawer
          :embedded-drawer-margin-block="pixelValue(blockMargin)"
          :embedded-drawer-margin-inline="pixelValue(inlineMargin)"
          :embedded-drawer-radius="pixelValue(pageRadius)"
          class="min-w-0 flex-1"
          :content-attrs="{ 'aria-label': 'Mail content' }"
        >
          <template #appbar>
            <MdvAppBar :title="destination" :heading-level="3">
              <template #leading>
                <MdvIconButton
                  :id="menuId"
                  variant="standard"
                  :aria-label="isDesktop ? 'Toggle mail folders' : 'Open mail folders'"
                  :aria-controls="isDesktop ? drawerId : modalId"
                  :aria-expanded="isDesktop ? drawerOpen : modalOpen"
                  :aria-haspopup="isDesktop ? undefined : 'dialog'"
                  @click="toggleDrawer"
                >
                  <MdvIcon :icon="menu" />
                </MdvIconButton>
              </template>
            </MdvAppBar>
          </template>
          <ul class="m-0 grid list-none gap-3 p-4">
            <li v-for="index in 6" :key="index" class="rounded-mdv-medium bg-mdv-surface-container-low p-4">
              Message {{ index }}
            </li>
          </ul>
        </MdvAppBarScaffold>
      </div>
    </div>
    <MdvModalNavigationDrawer v-if="!isDesktop" :id="modalId" v-model="modalOpen" title="Mail folders">
      <MdvNavigationDrawerItem
        v-for="item in destinations"
        :key="item.label"
        :label="item.label"
        :active="destination === item.label"
        @click="destination = item.label"
      >
        <template #icon><MdvIcon :icon="item.icon" /></template>
      </MdvNavigationDrawerItem>
    </MdvModalNavigationDrawer>
  </div>
</template>
```

  </template>
</DemoBlock>

## API

### Props

<ApiTable :items="scaffoldProps" />

### Slots

<SlotsTable :items="scaffoldSlots" />

### Exposed members

- `element`: Scaffold root, receiving native attributes such as `class`, `style`, `id`, and `dir`.
- `contentElement`: content scroll element. Use native `scrollTo()`, choosing smooth scrolling according to the reduced-motion preference.

The Scaffold has no additional component events or models. Bind content-native listeners through `content-attrs`.

## Types

```ts
import type { MdvAppBarScaffoldProps } from '@mdv-ui/mdv'
```
