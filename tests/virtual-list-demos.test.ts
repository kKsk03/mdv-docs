import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { expect, test, vi } from 'vitest'
import GroupedDemo from '../src/components/docs/demos/virtualList/grouped.vue'
import PaginationDemo from '../src/components/docs/demos/virtualList/pagination.vue'

test('the grouped demo keeps both sections and duplicate announcements on one scroll viewport', async () => {
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(318)
  const wrapper = mount(GroupedDemo, { attachTo: document.body })
  const viewport = wrapper.get<HTMLElement>('[aria-label="Announcements"]')
  const list = viewport.get('[role="list"]')

  await nextTick()
  expect(list.get('.mdv-list-subheader').text()).toBe('Pinned')
  expect(list.findAll('.mdv-list-subheader').map(heading => heading.text())).toContain('All announcements')
  for (const position of [1, 6]) {
    const item = list.get(`[aria-posinset="${position}"]`)
    expect(item.text()).toBe('Announcement 1')
    expect(item.attributes('aria-setsize')).toBe('35')
  }
  expect(list.find('[aria-posinset="35"]').exists()).toBe(false)

  viewport.element.scrollTop = 1800
  await viewport.trigger('scroll')
  const lastItem = list.get('[aria-posinset="35"]')
  expect(lastItem.text()).toBe('Announcement 30')
  expect(lastItem.attributes('aria-setsize')).toBe('35')
  expect(list.find('[aria-posinset="1"]').exists()).toBe(false)
})

test('the pagination demo fills a short viewport and retries a failed page without duplicating records', async () => {
  vi.useFakeTimers()
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(288)
  const wrapper = mount(PaginationDemo, { attachTo: document.body })
  const viewport = wrapper.get<HTMLElement>('[aria-label="Paged records"]')
  const count = wrapper.get('[role="status"]')
  const loading = '[aria-label="Loading records"]'
  const retry = 'button[aria-label="Retry loading records"]'

  async function finishRequest() {
    await vi.advanceTimersByTimeAsync(700)
    await nextTick()
  }

  await nextTick()
  expect(viewport.find(loading).exists()).toBe(true)
  await finishRequest()
  expect(count.text()).toBe('3 of 60 records')
  expect(viewport.find(loading).exists()).toBe(true)
  await finishRequest()
  expect(count.text()).toBe('23 of 60 records')
  expect(viewport.find(loading).exists()).toBe(false)

  viewport.element.scrollTop = 1000
  await viewport.trigger('scroll')
  await finishRequest()
  expect(viewport.find(retry).exists()).toBe(true)
  await finishRequest()
  expect(count.text()).toBe('23 of 60 records')
  await viewport.get(retry).trigger('click')
  expect(viewport.find(loading).exists()).toBe(true)
  expect(document.activeElement).toBe(viewport.element)
  await finishRequest()
  expect(count.text()).toBe('43 of 60 records')
  expect(viewport.find(retry).exists()).toBe(false)
  expect(viewport.findAll('[aria-posinset="24"]')).toHaveLength(1)
})

test('both Virtual List articles show the same source as the live demos', async () => {
  const sources = await Promise.all(['basic', 'grouped', 'pagination'].map(async (demo) => (
    await readFile(resolve('src/components/docs/demos/virtualList', `${demo}.vue`), 'utf8')
  ).trimEnd()))

  for (const locale of ['en-US', 'zh-CN']) {
    const article = await readFile(resolve('src/content', locale, 'components/virtual-list.md'), 'utf8')
    expect([...article.matchAll(/```vue:line-numbers\n([\s\S]*?)\n```/g)].map(match => match[1])).toEqual(sources)
  }
})
