const puppeteer = require('puppeteer-core')
const path = require('path')

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const FILE = 'file:///' + path.resolve(__dirname, 'poster.html').replace(/\\/g, '/')
const OUT = path.resolve(__dirname, 'poster.png')

;(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none']
  })
  const page = await browser.newPage()
  await page.setViewport({ width: 1080, height: 1500, deviceScaleFactor: 2 })
  await page.goto(FILE, { waitUntil: 'networkidle0' })
  await new Promise((r) => setTimeout(r, 900))
  await page.screenshot({ path: OUT, type: 'png' })
  await browser.close()
  console.log('saved', OUT)
})().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
