import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { expect, test, vi } from 'vitest'
import PaginationDemo from '../src/components/docs/demos/virtualList/pagination.vue'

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
  const sources = await Promise.all(['basic', 'pagination'].map(async (demo) => (
    await readFile(resolve('src/components/docs/demos/virtualList', `${demo}.vue`), 'utf8')
  ).trimEnd()))

  for (const locale of ['en-US', 'zh-CN']) {
    const article = await readFile(resolve('src/content', locale, 'components/virtual-list.md'), 'utf8')
    expect([...article.matchAll(/```vue:line-numbers\n([\s\S]*?)\n```/g)].map(match => match[1])).toEqual(sources)
  }
})
