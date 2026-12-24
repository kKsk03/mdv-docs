import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import AvatarButtonAppearanceDemo from '../src/components/docs/demos/avatarButton/appearance.vue'
import AvatarButtonBasicDemo from '../src/components/docs/demos/avatarButton/basic.vue'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

test('AvatarButton basic demo reports the native button action', async () => {
  const wrapper = mount(AvatarButtonBasicDemo)
  const [firstButton] = wrapper.findAll('button')

  await firstButton!.trigger('click')
  await flushPromises()

  expect(wrapper.get('[role="status"]').text()).toBe('Alex Lee profile opened.')
})

test('AvatarButton appearance demo applies a custom outline width', () => {
  const wrapper = mount(AvatarButtonAppearanceDemo)
  const customOutlineButton = wrapper
    .findAll('button')
    .find(button => button.element.style.getPropertyValue('--mdv-avatar-button-border-width') === '3px')

  expect(customOutlineButton).toBeDefined()
})

test('AvatarButton articles show the source of each shared demo', async () => {
  const demos = ['basic', 'appearance']
  const sources = await Promise.all(demos.map(demo =>
    readFile(resolve(process.cwd(), `src/components/docs/demos/avatarButton/${demo}.vue`), 'utf8'),
  ))

  for (const locale of ['en-US', 'zh-CN']) {
    const article = await readFile(resolve(process.cwd(), `src/content/${locale}/components/avatar-button.md`), 'utf8')
    const snippets = [...article.matchAll(/```vue:line-numbers\n([\s\S]*?)\n```/g)]
      .map(match => match[1]?.trimEnd())

    expect(snippets).toEqual(sources.map(source => source.trimEnd()))
  }
})
