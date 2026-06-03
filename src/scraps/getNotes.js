import * as cheerio from 'npm:cheerio'
import postures from '../jsons/postures.json' with { type: 'json' }
import pLimit from 'npm:p-limit'

const limit = pLimit(3)

const updatedPostures = await Promise.all(
  postures.map(posture =>
    limit(async () => {
      const html = await (await fetch(posture.href)).text()
      const $ = cheerio.load(html)

      const $content = $('.nv-content-wrap.entry-content')

      $content.children().first().remove()

      const notes = $content.html()

      return {
        ...posture,
        notes,
      }
    })
  )
)

Deno.writeTextFileSync(
  '/media/martincito/freedom/repos/yoga-poses/src/jsons/postures_with_notes.json',
  JSON.stringify(updatedPostures, null, 2)
)