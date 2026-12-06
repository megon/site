import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const siteUrl = 'https://megon.com.br'
const ptTitle = 'Megon | IA e automação para pequenas empresas'
const ptDescription = 'A Megon automatiza processos manuais de pequenas empresas com IA e sistemas simples: do diagnóstico ao sistema funcionando, incluindo atendimento no WhatsApp.'
const enTitle = 'Megon | AI and automation for small businesses'
const enDescription = 'Megon automates manual processes in small businesses with AI and simple systems: from diagnosis to a working system, including WhatsApp support.'

const indexPath = new URL('../dist/index.html', import.meta.url)
const enDir = new URL('../dist/en/', import.meta.url)
const enPath = new URL('../dist/en/index.html', import.meta.url)

const template = await readFile(indexPath, 'utf8')

function injectApp(html, appHtml) {
  return html.replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`)
}

function makeEnglishHtml(html) {
  return html
    .replace('<html lang="pt-BR">', '<html lang="en">')
    .replaceAll(ptTitle, enTitle)
    .replaceAll(ptDescription, enDescription)
    .replace(
      'content="Megon, automação para pequenas empresas, IA para pequenas empresas, automação de WhatsApp, atendimento com IA, planilha para sistema, sistema sob medida"',
      'content="Megon, small business automation, AI for small businesses, WhatsApp automation, AI customer support, spreadsheet to system, custom software"'
    )
    .replace(`rel="canonical" href="${siteUrl}/"`, `rel="canonical" href="${siteUrl}/en/"`)
    .replace(`property="og:url" content="${siteUrl}/"`, `property="og:url" content="${siteUrl}/en/"`)
    .replace('property="og:locale" content="pt_BR"', 'property="og:locale" content="en_US"')
    .replace('property="og:locale:alternate" content="en_US"', 'property="og:locale:alternate" content="pt_BR"')
    .replace(
      '<strong>A Megon precisa de JavaScript habilitado para renderizar este site.</strong>',
      '<strong>Megon needs JavaScript enabled to render this site.</strong>'
    )
}

const ptAppHtml = await render('pt-BR')
const enAppHtml = await render('en')

await writeFile(indexPath, injectApp(template, ptAppHtml))
await mkdir(enDir, { recursive: true })
await writeFile(enPath, injectApp(makeEnglishHtml(template), enAppHtml))
