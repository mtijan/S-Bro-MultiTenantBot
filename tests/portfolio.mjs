import assert from 'node:assert/strict'
import { mkdir, readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import puppeteer from 'puppeteer-core'
import { loadEnv, preview } from 'vite'

// Check the packaged assets, including SVG markup invisible in the screenshots.
const assets = await readdir('dist', {recursive:true})
assert.equal(assets.filter(f => /\.(mmd|md|map|docx|pdf|sqlite|env|log)$/i.test(f)).length, 0)
const diagrams = assets.filter(f => /[\\/](id|en)-[1-4]-.*\.svg$/.test(f))
assert.equal(diagrams.length, 8)
for (const file of diagrams) {
  const svg = await readFile(join('dist', file), 'utf8')
  assert.ok(!/(?:\/api\/|\/internal\/|https?:\/\/(?!www\.w3\.org\/)|wa-bot-|cookie|access_token|refresh_token|authorization|bearer|password|backend\/|uploads\/|jwt|secret|authfile|session_id|delivery_logs|localhost|(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?![\d.])|@import|<foreignObject|<script|<metadata|<image\b|\shref=|<a\b|\son\w+=)/i.test(svg), 'Review ' + file)
  assert.ok(svg.includes('<text') && svg.includes('viewBox='))
}
console.log('PASS 8 static WA-Bot diagrams and public file checks')

const env = loadEnv('production', process.cwd(), 'VITE_PUBLIC_TRIAL_')
const configured = Boolean(env.VITE_PUBLIC_TRIAL_USER && env.VITE_PUBLIC_TRIAL_PASSWORD)
const out = process.argv[2]
if (out) await mkdir(out, { recursive: true })
const browser = await puppeteer.launch({
  headless: true, pipe: true,
  executablePath: process.env.CHROME_PATH || (process.platform === 'win32'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined),
  args: ['--disable-background-networking', '--disable-sync'],
})
let server
try {
  server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
  const base = new URL(`http://127.0.0.1:${server.httpServer.address().port}`)
  const page = await browser.newPage()
  page.setDefaultTimeout(6000)
  const errors = []
  const api = []
  const open = path => page.goto(new URL(path, base).href, { waitUntil: 'domcontentloaded' })
  const wait = selector => page.waitForSelector(selector, { visible: true })
  const click = selector => page.click(selector)
  const text = selector => page.$eval(selector, el => el.innerText)
  const focused = selector => page.waitForFunction(s => document.activeElement.matches(s), {}, selector)
  const scheme = value => page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value }])
  const topic = index => '.topic:nth-of-type(' + index + ')'
  const theme = value => wait('[data-theme="' + value + '"]')
  const location = () => new URL(page.url()).pathname + new URL(page.url()).search + new URL(page.url()).hash

  // Exercise the real controls without visiting staging or modifying the system clipboard.
  async function checkLink(selector, activate) {
    assert.ok(await page.$eval(selector, a =>
      a.href === 'https://stagingwabot.web.id/' && a.target === '_blank' &&
      a.relList.contains('noopener') && a.relList.contains('noreferrer')))
    await page.$eval(selector, a => a.addEventListener('click', e => {
      e.preventDefault()
      a.dataset.activated = 'yes'
    }, { once: true }))
    await activate()
    await wait(selector + '[data-activated=yes]')
  }

  const live = '.flow-side button:first-of-type'
  const flows = '.flow-side button:nth-of-type(2)'
  async function checkTrial(selector, activate) {
    await checkLink(selector, activate)
    assert.equal(Boolean(await page.$('.trial')), configured)
    if (!configured) return
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true, value: { writeText: async value => { window.trialCopy = value } },
      })
    })
    const button = '.trial-field:last-child button:last-child'
    const password = '.trial-field:last-child strong'
    const hidden = await text(password)
    assert.ok(/^•+$/.test(hidden))
    await click('.trial-field:first-child button')
    assert.ok(await page.evaluate(user => window.trialCopy === user, env.VITE_PUBLIC_TRIAL_USER))
    await click(button)
    assert.ok(await page.evaluate(value => window.trialCopy === value, env.VITE_PUBLIC_TRIAL_PASSWORD))
    await click('.trial-eye')
    assert.ok(await page.$eval(password, el => el.textContent === window.trialCopy))
    await click('.trial-eye')
    assert.ok(await text(password) === hidden)
    await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error('Denied')) })
    await click(button)
    await page.waitForFunction(() => document.querySelector('.trial p').textContent.includes('manual'))
    assert.ok(await page.$eval(password, el => el.textContent === window.trialCopy))
    await click('.trial-eye')
    await page.evaluate(() => { delete window.trialCopy })
  }

  page.on('pageerror', error => errors.push(error.message))
  page.on('response', res => { if (res.status() >= 400) errors.push(res.status() + ' ' + new URL(res.url()).pathname) })
  await page.setRequestInterception(true)
  page.on('request', request => {
    const { origin, pathname, protocol } = new URL(request.url())
    if (pathname.startsWith('/api/')) {
      api.push(pathname)
      return request.abort()
    }
    if (origin === base.origin || ['data:', 'blob:'].includes(protocol)) return request.continue()
    errors.push('External request ' + origin)
    return request.abort()
  })

  await page.setViewport({ width: 1440, height: 900 })
  await scheme('light')
  await open('/')
  await theme('light')
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en')
  assert.equal(await page.$$eval('a[href="https://github.com/mtijan"]', a => a.length), 2)
  await page.keyboard.press('Tab')
  await focused('.skip')
  await page.keyboard.press('Enter')
  await focused('main')
  await page.keyboard.press('Tab')
  await focused('.primary')
  await checkLink('.hero .primary', () => page.keyboard.press('Enter'))
  assert.equal(await text(live), 'Live Demo')
  assert.equal(await text(flows), 'Chatbot flows')
  await click(live)
  await wait('.live-demo')
  assert.equal(location(), '/?panel=live')
  await checkTrial('.live-demo .primary', () => click('.live-demo .primary'))
  if (configured) await click('.trial-eye')
  await click(flows)
  await wait('.flow-map')
  assert.equal(await page.$('.trial'), null)
  await page.goBack()
  await wait('.live-demo')
  if (configured) assert.ok(/^•+$/.test(await text('.trial-field:last-child strong')))
  await page.focus('nav a[href="/demo"]')
  await page.keyboard.press('Enter')
  await wait('.no-reply')
  await focused('h1')
  await page.keyboard.press('Tab')
  await focused(live)
  await page.keyboard.press('Enter')
  await wait('.live-demo')
  await page.keyboard.press('Tab')
  await focused(flows)
  await page.keyboard.press('Space')
  await wait('.flow-map')
  await page.keyboard.press('Tab')
  await focused('.show-messages')
  await page.keyboard.press('Tab')
  await focused(topic(1))
  await page.keyboard.press('Space')
  await wait('.answer')
  assert.equal(location(), '/demo?topic=hours')
  assert.match(await text('.answer'), /9 am to 5 pm/)
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => location.search === '?topic=location' && document.querySelector('.topic:nth-of-type(2)[aria-pressed=true]'))
  assert.match(await text('.answer'), /Bandung/)
  await page.goBack()
  await page.waitForFunction(() => document.querySelector('.answer')?.innerText.includes('9 am'))
  await page.goForward()
  await page.waitForFunction(() => document.querySelector('.answer')?.innerText.includes('Bandung'))
  await click(live)
  await wait('.live-demo')
  await click('.show-messages')
  await focused('.conversation')
  await wait('.answer')
  assert.equal(location(), '/demo?topic=location#messages')
  await click(live)
  await wait('.live-demo')
  await click(flows)
  await wait('.answer')
  assert.equal(location(), '/demo?topic=location')
  assert.match(await text('.answer'), /Bandung/)
  await scheme('dark')
  await theme('dark')
  await click('.scheme')
  await theme('light')
  await click('.language')
  await page.waitForFunction(() => document.documentElement.lang === 'id')
  await page.reload()
  await wait('.answer')
  assert.match(await text('.answer'), /Jl. Melati/)
  await theme('light')
  await click('.scheme')
  await theme('dark')
  await click('.reset')
  await wait('.no-reply')
  await focused(topic(1))
  assert.equal(location(), '/demo')
  await open('/demo?topic=unknown')
  await wait('.no-reply')
  await click('.demo > a')
  await wait('.hero')
  await click(topic(2))
  await wait('.demo .answer')
  assert.equal(location(), '/demo?topic=location')
  assert.match(await text('.answer'), /Bandung/)
  await click('.logo')
  await wait('.hero')
  await click(topic(1))
  await wait('.demo .answer')
  assert.equal(location(), '/demo?topic=hours')
  assert.match(await text('.answer'), /09.00/)
  await click('nav [href="/#architecture"]')
  await focused('#architecture')
  await click('.architecture a')
  await wait('.study')
  await focused('.study #architecture')
  for (const id of ['sessions', 'isolation']) {
    await click('.study a[href="/"]')
    await wait('.notes')
    await click('.notes a[href$="#' + id + '"]')
    await focused('#' + id)
    assert.equal(location(), '/case-study#' + id)
  }
  await click('footer [href="#top"]')
  await focused('header')
  await checkTrial('.study .primary', () => click('.study .primary'))
  assert.match(location(), /^\/case-study/)
  await click('.logo')
  await wait('.hero')
  await click('.hero a[href="/case-study"]')
  await wait('.study #scope')
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await click('nav a[href="/demo"]')
  await wait('.demo')
  assert.equal(await page.$eval('.topic', el => getComputedStyle(el).transitionDuration), '0s')
  await click('nav a[href="/case-study"]')
  await wait('.study')
  await click('nav a[href="/"]')
  await wait('.hero')
  await scheme('dark')
  console.log('PASS keyboard, topics, history, reset, preferences, studies and anchors')

  const exported = new Map()
  async function checkRequirements(path, lang) {
    const kind = path.split('/').pop().toUpperCase()
    const filename = kind + '-' + lang + '.md'
    const original = (await readFile(join('src/documents', filename), 'utf8')).replaceAll('\r\n', '\n')
    const download = await page.$eval('.document-actions a', a => [a.download, decodeURIComponent(a.href.split(',')[1])])
    assert.equal(download[0], 'S-BRO-' + filename)
    assert.ok(download[1].replaceAll('\r\n', '\n') === original)
    assert.ok(!/https?:|@|(?:\d{1,3}\.){3}\d+|\/api\/|\/internal\/|secret|token|password|\.sqlite|\.env|WA_BOT_/i.test(original))
    const refs = original.match(/(?:FR-\d+|TC-[A-Z-]+-\d+|AC-\d+[A-Z])/g)
    if (lang === 'en') exported.set(kind, refs)
    else assert.deepEqual(refs, exported.get(kind))
    assert.equal(await page.$$eval('section .requirement-source', items => items.length), 7)
    assert.equal(await page.$$eval('section li strong', items => items.length), kind === 'PRD' ? 21 : 0)
    await page.evaluate(() => { window.print = () => { window.printRequested = true } })
    await click('.document-actions button')
    assert.ok(await page.evaluate(() => window.printRequested))
    if (out) {
      await page.evaluate(() => document.fonts.ready)
      await page.emulateMediaType('print')
      assert.equal(await page.$eval('.requirements h1', el => getComputedStyle(el).color), 'rgb(23, 16, 32)')
      const file = join(out, 'S-BRO-' + kind + '-' + lang + '.pdf')
      const result = await page.pdf({
        path: file, format: 'A4', preferCSSPageSize: true, printBackground: true,
        displayHeaderFooter: true, headerTemplate: '<div></div>',
        footerTemplate: '<div style="width:100%;padding:0 16mm;font:9px Arial;color:#594786">S-BRO &nbsp; / &nbsp; ' +
          kind + ' &nbsp; · &nbsp; ' + lang.toUpperCase() +
          '<span style="float:right"><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
      })
      await page.emulateMediaType(null)
      const pdf = Buffer.from(result).toString('latin1')
      assert.ok(!pdf.includes('127.0.0.1') && !pdf.includes('localhost'))
      console.log(filename, 'A4 pages', (pdf.match(/\/Type\s*\/Page\b/g) || []).length)
    }
  }

  const docs = ['/project/brd', '/project/prd', '/project/srs', '/project/diagrams']
  const projectPaths = ['/project', ...docs]
  await click('.project-intro a[href="/project"]')
  await focused('.project-story h1')
  assert.match(await text('.project-story'), /LeadWave/)
  await click('nav a[href="/project#docs"]')
  await focused('#docs')
  await click('.doc-list a[href="/project/brd"]')
  await focused('.reader h1')
  await click('aside a[href="/project/brd#BR-04"]')
  await focused('#BR-04')
  for (const [source, target] of [['BR-04', 'PR-04'], ['PR-04', 'SR-04'], ['SR-04', 'D3']]) {
    await click('#' + source + ' .trace-links a[href$="#' + target + '"]')
    await focused('#' + target)
  }
  await page.reload()
  await wait('#D3')
  await page.waitForFunction(() => document.querySelector('#D3').getBoundingClientRect().top < 100)
  await page.focus('#D3 figure button')
  await page.keyboard.press('Enter')
  await wait('#D3 dialog[open]')
  await page.keyboard.press('Escape')
  await focused('#D3 figure button')
  await page.goBack()
  await wait('#SR-04')
  assert.equal(location(), '/project/srs#SR-04')
  await click('.language')
  await page.waitForFunction(() => document.documentElement.lang === 'en')
  for (const path of projectPaths) {
    await open(path)
    await wait('h1')
    assert.ok(await page.evaluate(() => document.title.includes(document.querySelector('h1').textContent)))
    assert.equal(await page.$$eval('.trial', nodes => nodes.length), 0)
    if (path === '/project') continue
    if (docs.slice(0,2).includes(path)) await checkRequirements(path, 'en')
    if (path === '/project/srs') {
      assert.deepEqual(await page.$$eval('.reader h2 a', links => links.map(el => el.textContent)), ['FR-03','FR-19','FR-12','FR-25'])
    }
    if (path === '/project/diagrams') {
      assert.deepEqual(await page.$$eval('.reader h2 a', links => links.map(el => el.textContent)), ['3.1','3.3','3.6.2','3.7'])
      await page.$$eval('figure img', images => Promise.all(images.map(el => { el.loading = 'eager'; return el.decode() })))
    }
    const anchors = await page.$$eval('aside a', links => links.map(a => a.hash.slice(1)))
    assert.equal(anchors.length, docs.slice(0,2).includes(path) ? 9 : 4)
    assert.deepEqual(anchors, await page.$$eval('.reader section', nodes => nodes.map(el => el.id)))
    assert.ok(await page.$$eval('.trace-links a', links => links.length >= 4 && links.every(a =>
      /^\/project\/((brd#BR-0|prd#PR-0)[1-7]|(srs#SR-0|diagrams#D)[1-4])$/.test(a.pathname + a.hash))))
  }
  await click('.language')
  await page.waitForFunction(() => document.documentElement.lang === 'id')
  for (const path of docs.slice(0,2)) {
    await open(path)
    await wait('.requirements')
    await checkRequirements(path, 'id')
    await click('aside a[href$="-07"]')
    await focused('section[id$="-07"]')
    await click('section[id$="-07"] .trace-links a')
    await focused('section[id$="-07"]')
    assert.equal(location(), path.endsWith('brd') ? '/project/prd#PR-07' : '/project/brd#BR-07')
  }
  await open('/project/invalid')
  await wait('h1')
  assert.equal(await text('h1'), 'Halaman tidak ditemukan')
  console.log('PASS public documents, cross-links, diagram zoom, history, language and 404')

  for (const width of [375, 1440]) {
    await page.setViewport({ width, height: 854, hasTouch: width === 375, isMobile: width === 375 })
    for (const mode of ['dark', 'light']) {
      await open('/')
      await wait('.hero')
      if (await page.$eval('.portfolio', el => el.dataset.theme) !== mode) await click('.scheme')
      await theme(mode)
      for (const path of ['/', '/demo', '/demo?topic=hours', '/demo?topic=location', ...projectPaths, '/case-study']) {
        await open(path)
        await theme(mode)
        await wait(path.includes('?') ? '.answer' : 'h1')
        await page.evaluate(async () => {
          await document.fonts.ready
          await Promise.all(Array.from(document.images, image => {
            image.loading = 'eager'
            return image.decode()
          }))
        })
        assert.equal(await page.evaluate(() => document.documentElement.lang), 'id')
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && innerWidth === visualViewport.width), path + ' ' + width)
        if (out) {
          const name = (path.slice(1).replaceAll('/', '-').replace('?topic=', '-') || 'home') + '-' + width + '-' + mode + '-id.png'
          await page.screenshot({ path: join(out, name), fullPage: true })
        }
        assert.ok(await page.evaluate(() => !document.body.innerText.includes('\u00a7')))
        if (path === '/') {
          assert.equal(await page.$$eval('.hero + .project-intro + .preview', nodes => nodes.length), 1)
          assert.equal(await page.$$eval('.project-intro .doc-list a', links => links.length), 4)
        }
        if (path === '/project/diagrams') {
          for (const id of ['D1', 'D2', 'D3', 'D4']) {
            const selector = '#' + id + ' figure button'
            if (width === 375) await page.tap(selector)
            else await click(selector)
            await wait('dialog[open]')
            assert.ok(await page.$eval('dialog[open]', d => d.scrollWidth <= d.clientWidth + 1))
            const active = 'dialog[open] '
            assert.equal(await text(active + 'output'), '100%')
            await click(active + '.zoom-tools button:nth-of-type(2)')
            assert.equal(await text(active + 'output'), '125%')
            await click(active + '.zoom-tools button:first-child')
            assert.equal(await text(active + 'output'), '100%')
            await click(active + '.fit')
            assert.ok(await page.$eval(active + '.diagram-scroll', el => el.scrollWidth <= el.clientWidth + 1))
            if (out && width === 1440 && mode === 'light') {
              await page.screenshot({path: join(out, id + '-fit.png')})
            }
            await click(active + 'form button')
            await focused(selector)
          }
        }
        if (path === '/') {
          if (width === 375) await page.tap(live)
          else await click(live)
          await wait('.live-demo')
          await wait(live + '[aria-pressed=true]')
          assert.equal(Boolean(await page.$('.live-demo .trial')), configured)
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
          await page.evaluate(() => Promise.all(document.getAnimations().map(animation => animation.finished)))
          if (out) await (await page.$('.flow')).screenshot({ path: join(out, 'live-' + width + '-' + mode + '-id.png') })
          if (width === 375) await checkTrial('.live-demo .primary', () => page.tap('.live-demo .primary'))
          await click(flows)
          await wait('.flow-map')
        }
      }
      if (width === 375) {
        await checkTrial('.study .primary', () => page.tap('.study .primary'))
        await open('/demo')
        await wait('.no-reply')
        await page.tap(topic(2))
        await wait('.answer')
        assert.match(await text('.answer'), /Bandung/)
        await page.tap('.reset')
        await wait('.no-reply')
      }
    }
  }
  console.log('PASS live demo links, trial configuration:', configured ? 'copy, reveal and manual fallback' : 'omitted')
  await page.setViewport({ width: 320, height: 740 })
  for (const path of ['/', '/?panel=live', '/demo?topic=hours', ...projectPaths, '/case-study']) {
    await open(path)
    await wait('h1')
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    await page.evaluate(() => document.fonts.ready)
    // The decorative wave intentionally spans both margins of main.
    const overflow = await page.evaluate(() => [...document.querySelectorAll('html,body,.flow,header,footer,button,a,h1,h2,select,p')]
      .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => [el.localName, el.className, el.scrollWidth, el.clientWidth]))
    assert.deepEqual(overflow, [], path + ' at 200% ' + JSON.stringify(overflow))
  }
  const blocked = await page.evaluateOnNewDocument(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Denied') } })
  })
  await open('/demo/')
  await wait('.no-reply')
  await click('.language')
  await click('.scheme')
  await theme('light')
  await click(topic(1))
  await wait('.answer')
  assert.match(await text('.answer'), /09.00/)
  await page.removeScriptToEvaluateOnNewDocument(blocked.identifier)
  await open('/missing-page')
  await wait('h1')
  assert.equal(await text('h1'), 'Halaman tidak ditemukan')
  await click('main a[href="/"]')
  await wait('.hero')
  assert.equal(await page.$$eval('a[href^="/"]', (links, allowed) => links.every(link =>
    allowed.includes(link.pathname)), ['/', '/demo', '/case-study', ...projectPaths]), true)
  assert.deepEqual(api, [])
  assert.deepEqual(errors, [])
  console.log('PASS ID 44 renders, touch, 320px with 200% text, blocked storage, zero public API or external requests')
} finally {
  if (server) await server.close()
  await browser.close()
}
