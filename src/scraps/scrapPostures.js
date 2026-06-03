import * as cheerio from 'npm:cheerio'

const url = "https://pranayoga.co.in/asana/all-yoga-postures/page/NUMBER/"

const postures = []

for (let i = 1; i <= 12; i++) {
    const cUrl = url.replace('NUMBER', i)
    const html = await (await fetch(cUrl)).text()
    const $ = cheerio.load(html)

    postures.push(...($('#category_posts_div').map((_, el) => {
        const item = $(el).find('a').eq(1)
        const text = item.text()
        const href = item.attr('href')
        const imgSrc = $(el).find('a img').attr('src');

        return { href, text, imgSrc }
        }
    ).toArray()))
}

Deno.writeFileSync('jsons/postures.json', JSON.stringify(postures))
