<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import ApiTable from '@/components/docs/ApiTable.vue'
import SlotsTable from '@/components/docs/SlotsTable.vue'
import AppBarScaffoldEmbeddedDrawerDemo from '@/components/docs/demos/appBarScaffold/embeddedDrawer.vue'
import AppBarScaffoldScrollDemo from '@/components/docs/demos/appBarScaffold/scroll.vue'
import type { ApiTableItem, SlotTableItem } from '@/components/docs/api-table.types'

const scaffoldProps: ApiTableItem[] = [
  { name: 'contentAttrs', type: 'HTMLAttributes', description: '传给正文滚动区的原生属性和事件。默认 role 为 region、tabindex 为 0，不自动生成可访问名称。需要命名时可传入 aria-label 或 aria-labelledby。' },
  { name: 'embeddedDrawer', type: 'boolean', default: 'false', description: '当标准抽屉紧邻 Scaffold 前方且视口宽度达到 768px 时，启用桌面嵌入布局。' },
  { name: 'embeddedDrawerMarginBlock', type: 'number | string', default: '8px', description: '设置嵌入式页面在块轴两侧的间距。' },
  { name: 'embeddedDrawerMarginInline', type: 'number | string', default: '8px', description: '设置嵌入式页面行内末端的间距。标准抽屉收起且没有相邻的可见标准导航轨时，同一个值也用于行内起始边。' },
  { name: 'embeddedDrawerRadius', type: 'number | string', default: '超大圆角令牌（默认 28px）', description: '设置嵌入式页面的圆角。字符串采用 CSS border-radius 语法。' },
]
const scaffoldSlots: SlotTableItem[] = [
  { name: 'appbar', description: '放置一个 MdvAppBar，可经过包装组件。自动关联当前 Scaffold 的正文滚动区。' },
  { name: 'default', description: '正文内容。不会自动添加 main 地标或正文 padding；滚动区没有隐式可访问名称。' },
]
</script>
# 应用栏布局

`MdvAppBarScaffold` 把[应用栏](./app-bar)放在独立滚动的正文上方，适用于应用外壳或需要单独滚动的内容面板。

## 基本用法

在 `#appbar` 中放置一个 `MdvAppBar`，正文放在默认插槽。应用栏会自动跟随 Scaffold 的正文滚动区。给 Scaffold 设置明确高度，也可以在已有明确高度的纵向 Flex 布局中使用 `flex-1 min-h-0`。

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

在预览的正文中滚动，可以比较[应用栏的滚动行为](./app-bar#滚动与-scaffold)。滚动条从应用栏下方开始。栏收合或隐藏时，正文滚动区随之增高，并保持滚动位置。

## 标准抽屉布局

在同一个横向 Flex 容器里，把标准[导航抽屉](./navigation-drawer)放在 Scaffold 紧前面。默认布局会将应用栏的背景延伸到抽屉圆角后方。Scaffold 正文背景透明，由外层容器提供页面底色，可使用 `bg-mdv-surface`。

## 桌面嵌入式抽屉

在 Scaffold 上开启 `embedded-drawer`。视口宽度达到 **768px** 时，抽屉贴着页面的一侧使用直角。应用栏和正文组成一块圆角页面，使用 `surface` 色彩角色，抽屉和外层容器使用 `surface-container`。默认在块轴两侧和行内末端留出 8px。页面圆角跟随主题的超大圆角令牌，默认是 28px。

用 `embedded-drawer-margin-block`、`embedded-drawer-margin-inline` 和 `embedded-drawer-radius` 调整页面间距和圆角。数字按像素处理，支持 `0`。间距也接受非负 CSS 长度或百分比，例如 `1rem` 或 `2%`。圆角接受 `16px 24px` 等 CSS `border-radius` 值。

抽屉收起时，图标和文字留在原位，页面向抽屉一侧推进并逐渐盖住它们。展开时页面反向移动，逐渐露出内容。布局和动效在 RTL 下镜像，并遵循减少动态效果偏好。

单独使用抽屉时，收起后的行内起始边也使用相同的行内间距。搭配标准[导航轨](./navigation-rail)时，把导航轨紧放在抽屉前面，收起后页面贴合导航轨。可以用 `v-if` 或 `hidden` 让导航轨退出布局。

示例根据视口宽度选择导航形式。小于 768px 时，Scaffold 使用默认的页面形状。

- **1200px 及以上**显示导航轨和嵌入式抽屉。用 **Drawer open** 体验开合动画，用 **Show navigation rail** 对比收起后的留白。
- **600px 至 1199px** 显示导航轨，通过应用栏菜单打开[模态抽屉](./navigation-drawer#响应式布局)。
- **小于 600px** 时通过应用栏菜单打开导航。

在桌面档位，用 **Block margin (px)**、**Inline margin (px)** 和 **Page radius (px)** 调整尺寸。清空输入框即可恢复对应的默认值。缩放视口时，示例会记住桌面抽屉的开合设置和输入值。预览区较窄时，可横向滚动查看完整布局。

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

### 属性

<ApiTable :items="scaffoldProps" />

### Slots

<SlotsTable :items="scaffoldSlots" />

### 暴露成员

- `element`：Scaffold 根元素，接收组件的 `class`、`style`、`id`、`dir` 等原生属性。
- `contentElement`：正文滚动元素，可调用原生 `scrollTo()`，并按减少动态效果偏好选择是否平滑滚动。

Scaffold 没有额外的组件事件或模型。正文原生事件通过 `content-attrs` 绑定。

## 类型

```ts
import type { MdvAppBarScaffoldProps } from '@mdv-ui/mdv'
```
