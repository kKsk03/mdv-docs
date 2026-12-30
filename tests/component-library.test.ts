import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, test, vi } from 'vitest'
import { createI18n } from 'vue-i18n'
import App from '../src/App.vue'
import avatarProfileUrl from '../src/assets/images/avatar-profile.png'
import { navigationItems } from '../src/content/registry.ts'
import enUS from '../src/locales/en-US.ts'
import zhCN from '../src/locales/zh-CN.ts'
import router from '../src/router/index.ts'
import { setReducedMotion } from './setup.ts'

afterEach(() => {
  localStorage.removeItem('mdv-docs-locale')
})

test.each([
  { locale: 'en-US', heading: 'Component Library', fragment: 'component-library', linkLabel: 'Link to section: Component Library' },
  { locale: 'zh-CN', heading: '组件库', fragment: '组件库', linkLabel: '跳转到章节：组件库' },
] as const)('the $locale landing route shows the component library without an article layout', async ({ locale, heading, fragment, linkLabel }) => {
  const components = navigationItems.find(item => item.id === 'components' && 'pages' in item)
  if (!components || !('pages' in components)) throw new Error('Missing components in the navigation registry')

  localStorage.setItem('mdv-docs-locale', locale)
  await router.push('/')
  const i18n = createI18n({ legacy: false, locale: 'en-US', messages: { 'en-US': enUS, 'zh-CN': zhCN } })
  const wrapper = mount(App, { attachTo: document.body, global: { plugins: [router, i18n] } })
  const main = wrapper.get('main')
  expect(router.currentRoute.value.path).toBe(`/${locale}/getting-started/introduction`)
  expect(main.find('article, .docs-outline').exists()).toBe(false)
  expect(main.findAll('h1, h2').map(element => element.element.tagName)).toEqual(['H1', 'H2'])
  const hero = main.get('header')
  const brand = hero.get('h1')
  expect(brand.text()).toBe('Material Design Vue')
  expect(brand.find('svg, img').exists()).toBe(false)
  expect(brand.findAll('.introduction-hero__initial').map(initial => initial.text())).toEqual(['M', 'D', 'V'])
  const actions = hero.findAll('a[href]')
  expect(hero.find('button').exists()).toBe(false)
  expect(actions.map(link => link.attributes('href'))).toEqual([
    `/${locale}/getting-started/setup`, `#${encodeURIComponent(fragment)}`, 'https://github.com/kKsk03/mdv',
  ])
  expect(actions.map(link => link.text())).toEqual(locale === 'zh-CN'
    ? ['开始使用', '浏览组件', 'GitHub'] : ['Get started', 'Components', 'GitHub'])
  expect(actions[2]!.attributes('target')).toBe('_blank')
  const facts = hero.findAll('li').map(item => item.text())
  expect(facts).toContain(`v${__MDV_LIBRARY__.version}`)
  expect(facts).toContain(`${__MDV_LIBRARY__.components} ${locale === 'zh-CN' ? '个组件' : 'components'}`)
  const catalog = main.get('section[aria-labelledby]')
  const libraryHeading = catalog.get<HTMLElement>('h2')
  expect(libraryHeading.attributes('id')).toBe(fragment)
  expect(libraryHeading.attributes('aria-label')).toBe(heading)
  expect(libraryHeading.text().replace(/^#\s*/, '')).toBe(heading)
  expect(libraryHeading.find('svg').exists()).toBe(false)
  const permalink = libraryHeading.get<HTMLAnchorElement>('a.docs-heading-anchor')
  expect(permalink.attributes('href')).toBe(actions[1]!.attributes('href'))
  expect(permalink.attributes('aria-label')).toBe(linkLabel)
  expect(permalink.element.tabIndex).toBe(0)
  expect(permalink.get('span[aria-hidden="true"]').text()).toBe('#')

  const scroll = vi.fn()
  libraryHeading.element.scrollIntoView = scroll
  await router.push(permalink.element.hash)
  await flushPromises()
  expect(router.currentRoute.value.hash).toBe(`#${fragment}`)
  expect(scroll).toHaveBeenCalledOnce()

  const entries = catalog.get('ul').findAll('li')
  expect(entries).toHaveLength(components.pages.length)
  for (const [index, page] of components.pages.entries()) {
    const entry = entries[index]!
    const link = entry.get('a[href]')
    const title = entry.get('.component-library__title')
    const subtitle = entry.find('.component-library__subtitle')
    expect(link.attributes('href')).toBe(`/${locale}/${page.slug}`)
    expect(title.text()).toBe(page.navigationLabel?.['en-US'] ?? page.title['en-US'])
    const labelIds = [title.attributes('id')]
    if (locale === 'en-US') {
      expect(subtitle.exists()).toBe(false)
    } else {
      expect(subtitle.text()).toBe(page.title[locale])
      labelIds.push(subtitle.attributes('id'))
    }
    expect(link.attributes('aria-labelledby')).toBe(labelIds.join(' '))
  }

  const buttonPath = `/${locale}/components/button`
  const navigate = vi.spyOn(router, 'push')
  await main.get(`a[href="${buttonPath}"]`).trigger('click')
  expect(navigate).toHaveBeenCalledOnce()
  await expect(navigate.mock.results[0]!.value).resolves.toBeUndefined()
  await flushPromises()
  expect(router.currentRoute.value.path).toBe(buttonPath)
  expect(main.get('article h1').text()).toContain(locale === 'en-US' ? 'Button' : '按钮')
  expect(main.find('.docs-outline').exists()).toBe(true)
})

test.each([
  { locale: 'en-US', slug: 'app-bar-scaffold', component: 'MdvAppBarScaffold', title: 'App Bar Scaffold', heading: 'Desktop embedded Drawer' },
  { locale: 'zh-CN', slug: 'app-bar-scaffold', component: 'MdvAppBarScaffold', title: '应用栏布局', heading: '桌面嵌入式抽屉' },
  { locale: 'en-US', slug: 'avatar', component: 'MdvAvatar', title: 'Avatar', heading: 'Sizes and shapes' },
  { locale: 'zh-CN', slug: 'avatar', component: 'MdvAvatar', title: '头像', heading: '尺寸与形状' },
  { locale: 'en-US', slug: 'avatar-button', component: 'MdvAvatarButton', title: 'Avatar Button', heading: 'Sizes and shapes' },
  { locale: 'zh-CN', slug: 'avatar-button', component: 'MdvAvatarButton', title: '头像按钮', heading: '尺寸与形状' },
  { locale: 'en-US', slug: 'chip-button', component: 'MdvChipButton', title: 'Chip Button', heading: 'Sizes' },
  { locale: 'zh-CN', slug: 'chip-button', component: 'MdvChipButton', title: '纸片按钮', heading: '尺寸' },
  { locale: 'en-US', slug: 'choice', component: 'MdvChoiceGroup', title: 'Choice Group', heading: 'Appearance and color' },
  { locale: 'zh-CN', slug: 'choice', component: 'MdvChoiceGroup', title: '分类选择', heading: '外观与颜色' },
  { locale: 'en-US', slug: 'virtual-list', component: 'MdvVirtualList', title: 'Virtual List', heading: 'Virtualize 10,000 rows' },
  { locale: 'zh-CN', slug: 'virtual-list', component: 'MdvVirtualList', title: '虚拟列表', heading: '虚拟渲染 10,000 行' },
] as const)('the $locale $component route loads its localized article', async ({ locale, slug, component, title, heading }) => {
  const path = `/${locale}/components/${slug}`
  localStorage.setItem('mdv-docs-locale', locale)
  await router.push(path)
  const i18n = createI18n({ legacy: false, locale: 'en-US', messages: { 'en-US': enUS, 'zh-CN': zhCN } })
  const wrapper = mount(App, { attachTo: document.body, global: { plugins: [router, i18n] } })
  await flushPromises()

  expect(router.currentRoute.value.path).toBe(path)
  expect(document.title).toBe(`${title} | Material Design Vue`)
  expect(wrapper.get('article h1').text()).toContain(title)
  const article = wrapper.get('article')
  expect(article.text()).toContain(component)
  expect(article.text()).toContain(heading)
  if (slug === 'avatar-button') {
    expect(article.text()).toContain('borderWidth')
  }
  if (slug === 'avatar') {
    expect(article.get('img[alt="Alex Lee"]').attributes('src')).toBe(avatarProfileUrl)
  }
  if (slug === 'avatar-button') {
    expect(article.get('button[aria-label="Open Alex Lee\'s profile"] img').attributes('src')).toBe(avatarProfileUrl)
  }
  expect(wrapper.find('.docs-outline').exists()).toBe(true)
  wrapper.unmount()
})

test.each([
  { locale: 'en-US', fragment: 'desktop-embedded-drawer', sourceLabel: 'Example code' },
  { locale: 'zh-CN', fragment: '桌面嵌入式抽屉', sourceLabel: '示例代码' },
] as const)('the $locale guide lets readers operate the embedded Drawer', async ({ locale, fragment, sourceLabel }) => {
  setReducedMotion(true)
  let width = 1440
  const queries = [600, 1200].map(breakpoint =>
    Object.assign(new EventTarget(), {
      media: `(min-width: ${breakpoint}px)`,
      breakpoint,
      matches: true,
    }),
  )
  const originalMatchMedia = window.matchMedia
  vi.stubGlobal('matchMedia', (query: string) =>
    queries.find(viewport => viewport.media === query) ?? originalMatchMedia(query),
  )
  async function resize(viewportWidth: number) {
    const previousWidth = width
    width = viewportWidth
    for (const query of queries) query.matches = width >= query.breakpoint
    for (const query of queries) {
      if ((previousWidth >= query.breakpoint) !== query.matches) query.dispatchEvent(new Event('change'))
    }
    await flushPromises()
  }

  await router.push({ path: `/${locale}/components/app-bar-scaffold`, hash: `#${fragment}` })
  const i18n = createI18n({ legacy: false, locale, messages: { 'en-US': enUS, 'zh-CN': zhCN } })
  const wrapper = mount(App, { attachTo: document.body, global: { plugins: [router, i18n] } })
  await flushPromises()

  const demo = wrapper.findAll('article .docs-demo').find(block => block.find('[aria-label="Mail content"]').exists())
  if (!demo) throw new Error('Missing embedded Drawer demo')
  const drawer = '[aria-label="Mail folders"]'
  const rail = '[aria-label="Primary navigation"]'
  const [drawerToggle, railToggle] = demo.findAll<HTMLInputElement>('input[type="checkbox"]')
  expect(drawerToggle!.element.checked).toBe(true)
  expect(demo.get(drawer).text()).toContain('Inbox')
  expect(demo.get(rail).text()).toContain('Mail')

  const [blockMargin, inlineMargin, pageRadius] = demo.findAll<HTMLInputElement>('input[type="number"]')
  await blockMargin!.setValue('12')
  await inlineMargin!.setValue('20')
  await pageRadius!.setValue('0')
  const page = demo.get<HTMLElement>('[aria-label="Mail content"]').element.closest<HTMLElement>('.mdv-app-bar-scaffold')!
  expect(page.style.getPropertyValue('--mdv-app-bar-scaffold-margin-block')).toBe('12px')
  expect(page.style.getPropertyValue('--mdv-app-bar-scaffold-margin-inline')).toBe('20px')
  expect(page.style.getPropertyValue('--mdv-app-bar-scaffold-radius')).toBe('0px')
  await pageRadius!.setValue('')
  expect(page.style.getPropertyValue('--mdv-app-bar-scaffold-radius')).toBe('')

  await railToggle!.setValue(false)
  expect(demo.find(rail).exists()).toBe(false)
  await drawerToggle!.setValue(false)
  expect(demo.get(drawer).attributes('aria-hidden')).toBe('true')

  await resize(1199)
  expect(demo.get(drawer).attributes('aria-hidden')).toBe('true')
  expect(demo.get(rail).text()).toContain('Mail')
  expect(demo.find('input[type="checkbox"]').exists()).toBe(false)
  expect(demo.find('input[type="number"]').exists()).toBe(false)
  const menu = demo.get('button[aria-label="Open mail folders"]')
  const dialogId = menu.attributes('aria-controls')
  const dialog = demo.get<HTMLDialogElement>(`[id="${dialogId}"]`)
  const closeEvent = new Event('close')
  Object.defineProperties(dialog.element, {
    showModal: { value: () => { dialog.element.open = true } },
    close: { value: () => {
      if (!dialog.element.open) return
      dialog.element.open = false
      queueMicrotask(() => dialog.element.dispatchEvent(closeEvent))
    } },
  })
  await menu.trigger('click')
  await flushPromises()
  expect(dialog.element.open).toBe(true)
  await dialog.findAll('button').find(button => button.text() === 'Saved')!.trigger('click')
  await flushPromises()
  expect(dialog.element.open).toBe(false)
  expect(demo.get('.docs-demo__preview h3').text()).toBe('Saved')

  demo.get<HTMLButtonElement>(`${rail} button`).element.focus()
  await resize(599)
  expect(demo.find(rail).exists()).toBe(false)
  expect(document.activeElement).toBe(menu.element)
  await menu.trigger('click')
  await flushPromises()
  expect(dialog.element.open).toBe(true)
  await resize(600)
  expect(demo.find(rail).exists()).toBe(true)
  expect(dialog.element.open).toBe(true)
  await resize(1200)
  expect(demo.find('dialog').exists()).toBe(false)
  expect(demo.find(rail).exists()).toBe(false)
  const desktopDrawerToggle = demo.findAll<HTMLInputElement>('input[type="checkbox"]')[0]!
  expect(desktopDrawerToggle.element.checked).toBe(false)
  expect(demo.findAll<HTMLInputElement>('input[type="number"]').map(input => input.element.value)).toEqual(['12', '20', ''])
  await desktopDrawerToggle.setValue(true)
  const folders = demo.get(drawer)
  expect(folders.attributes('aria-hidden')).toBeUndefined()

  const sourceToggle = demo.get('.docs-demo__toggle')
  expect(sourceToggle.text()).toBe(sourceLabel)
  await sourceToggle.trigger('click')
  expect(sourceToggle.attributes('aria-expanded')).toBe('true')
  const source = demo.get('pre').text()
  for (const prop of ['embedded-drawer-margin-block', 'embedded-drawer-margin-inline', 'embedded-drawer-radius']) {
    expect(source).toContain(':' + prop + '=')
    expect(wrapper.findAll('article table code').some(label => label.text() === prop)).toBe(true)
  }
  expect(demo.get('.docs-demo__preview h3').text()).toBe('Saved')
  wrapper.unmount()
})
