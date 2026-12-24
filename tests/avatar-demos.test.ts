import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { expect, test } from 'vitest'

test('Avatar articles show the source of each shared demo', async () => {
  const demos = ['basic', 'appearance']
  const sources = await Promise.all(demos.map(demo =>
    readFile(resolve(process.cwd(), `src/components/docs/demos/avatar/${demo}.vue`), 'utf8'),
  ))

  for (const locale of ['en-US', 'zh-CN']) {
    const article = await readFile(resolve(process.cwd(), `src/content/${locale}/components/avatar.md`), 'utf8')
    const snippets = [...article.matchAll(/```vue:line-numbers\n([\s\S]*?)\n```/g)]
      .map(match => match[1]?.trimEnd())
    expect(snippets).toEqual(sources.map(source => source.trimEnd()))
  }
})
