import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { MdvChipButton } from '@mdv-ui/mdv'
import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import ChipButtonBasicDemo from '../src/components/docs/demos/chipButton/basic.vue'
import ChipButtonSizesDemo from '../src/components/docs/demos/chipButton/sizes.vue'
import ChipButtonStatesDemo from '../src/components/docs/demos/chipButton/states.vue'

test('basic ChipButton demo keeps action behavior, link semantics, and live status in sync', async () => {
  const wrapper = mount(ChipButtonBasicDemo, { attachTo: document.body })
  const action = wrapper.get('button')
  const link = wrapper.get('a')

  expect(action.attributes('type')).toBe('button')
  expect(action.text()).toContain('Recover password')
  expect(link.attributes('href')).toBe('#chip-button-help')
  await action.trigger('click')
  await flushPromises()
  expect(wrapper.get('[role="status"]').text()).toBe('Password recovery opened.')
})

test('size demo presents preset and custom dimensions inside a constrained container', () => {
  const wrapper = mount(ChipButtonSizesDemo)
  const buttons = wrapper.findAll('button.mdv-chip-button')

  expect(buttons.map(button => button.classes())).toEqual([
    expect.arrayContaining(['mdv-chip-button--standard']),
    expect.arrayContaining(['mdv-chip-button--compact']),
    expect.arrayContaining(['mdv-chip-button--custom-size']),
  ])
  const customButton = wrapper.get<HTMLButtonElement>('.w-48 button')
  expect(customButton.text()).toBe('Custom dimensions')
  expect(customButton.element.style.getPropertyValue('--mdv-chip-button-surface-size')).toBe('24px')
  expect(customButton.element.style.getPropertyValue('--mdv-chip-button-font-size')).toBe('12px')
  expect(customButton.element.style.getPropertyValue('--mdv-chip-button-inline-space')).toBe('8px')
  expect(wrapper.text()).toContain('The interaction target remains 48px high.')
})

test('states demo covers semantic colors, border visibility, and disabled links', () => {
  const wrapper = mount(ChipButtonStatesDemo)
  const chipButtons = wrapper.findAllComponents(MdvChipButton)
  const borderedAction = chipButtons.find(button => button.text() === 'Bordered action')
  const borderlessAction = chipButtons.find(button => button.text() === 'Borderless action')

  expect(chipButtons.flatMap(button => button.props('color') ?? [])).toEqual([
    'primary',
    'secondary',
    'tertiary',
    'error',
  ])
  expect(borderedAction?.props('border')).toBe(true)
  expect(borderlessAction?.props('border')).toBe(false)
  expect(wrapper.get('button[disabled]').text()).toBe('Unavailable action')
  expect(wrapper.get('a[aria-disabled="true"]').attributes('href')).toBeUndefined()
})

test('ChipButton source examples stay identical in both localized articles', async () => {
  const demos = ['basic', 'sizes', 'states']
  for (const demo of demos) {
    const source = (
      await readFile(resolve(process.cwd(), `src/components/docs/demos/chipButton/${demo}.vue`), 'utf8')
    ).trimEnd()

    for (const locale of ['en-US', 'zh-CN'] as const) {
      const article = await readFile(
        resolve(process.cwd(), `src/content/${locale}/components/chip-button.md`),
        'utf8',
      )
      expect([...article.matchAll(/```vue:line-numbers\n([\s\S]*?)\n```/g)].map(match => match[1]?.trimEnd())).toContain(source)
    }
  }
})
