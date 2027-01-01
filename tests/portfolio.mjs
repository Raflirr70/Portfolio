import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = await createServer({ server: { host: '127.0.0.1', port: 0 } })
let browser
try {
  await server.listen()
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
  for (const [width, height] of [[1440, 900], [768, 1024], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height } })
    page.setDefaultTimeout(5000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.route('https://**', route => route.abort())
    await page.goto(server.resolvedUrls.local[0], { waitUntil: 'domcontentloaded', timeout: 20000 })
    await page.waitForSelector('#rpg-game', { state: 'attached' })
    assert.equal(await page.locator('section').count(), 6)
    assert.equal(await page.locator('.proj:visible').count(), width <= 600 ? 6 : 4)
    assert.equal(await page.locator('.proj.is-highlight:visible').count(), width <= 600 ? 1 : 1)
    assert.equal(await page.locator('#hscroll').evaluate(el => getComputedStyle(el).flexDirection), width <= 600 ? 'column' : 'row')
    assert.equal(await page.locator('.portrait').evaluate(el => el.naturalWidth > 0), true)
    if (width > 960) {
      await page.locator('nav a[href="#portfolio"]').click()
      await page.waitForSelector('nav a[href="#portfolio"][aria-current]')
      await page.locator('#portfolio-dots button').nth(2).click()
      await page.waitForSelector('#portfolio-dots button:nth-child(3)[aria-current]')
      await page.waitForFunction(() => [...document.querySelectorAll('.proj')].filter(card => getComputedStyle(card).visibility === 'visible').length === 4 && [...document.querySelectorAll('.proj.is-highlight')].filter(card => getComputedStyle(card).visibility === 'visible').length === 1)
      assert.equal(await page.locator('.proj.is-highlight h3').textContent(), 'Profile SDN Leuwimanggu')
      await page.locator('#portfolio-dots button').last().click()
      await page.waitForTimeout(450)
      const lastHighlight = page.locator('.proj.is-highlight')
      assert.equal(await lastHighlight.locator('h3').textContent(), 'Toko Jayusman')
      assert.equal((await lastHighlight.getAttribute('class')).includes('mr-4 scale-100'), true)
      const edge = await lastHighlight.evaluate(card => ({ left: card.getBoundingClientRect().left, right: card.getBoundingClientRect().right, trackLeft: card.parentElement.getBoundingClientRect().left, trackRight: card.parentElement.getBoundingClientRect().right }))
      assert.ok(edge.left >= edge.trackLeft + 10 && edge.right <= edge.trackRight + 4, JSON.stringify(edge))
    }
    await page.locator('#blog-search').fill('linux')
    assert.equal(await page.locator('.blog-card').count(), 2)
    const firstArticle = page.locator('.blog-card a').first()
    assert.equal(new URL(await firstArticle.getAttribute('href'), 'http://localhost').pathname, '/kustomisasi-linux-untuk-developer-tampilan-nyaman-ram-tetap-ringan')
    await firstArticle.hover()
    await page.waitForTimeout(250)
    assert.notEqual(await firstArticle.evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)')
    await page.locator('#tab-certifications').click()
    await page.locator('.cert-open').first().click()
    await page.waitForSelector('#cert-dialog[open]')
    await page.keyboard.press('Escape')
    await page.locator('#rpg-launch').click()
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => document.querySelector('#rpg-game pre').textContent.includes('Attack'))
    await page.keyboard.press('Escape')
    await page.waitForSelector('#rpg-game-popup', { state: 'hidden' })
    assert.notEqual(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY), 'hidden')
    assert.deepEqual(errors, [])
    console.log(`OK ${width}×${height}`)
    await page.close()
  }
} finally {
  await browser?.close()
  await server.close()
}
