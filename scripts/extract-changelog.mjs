import { readFile } from 'node:fs/promises'

const input = process.argv[2]
if (!input) {
  process.exit(0)
}

const version = input.replace(/^v/, '')
const escapedVersion = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const changelog = await readFile('CHANGELOG.md', 'utf8')
const headingPattern = new RegExp(
  `^## \\[?${escapedVersion}\\]?(?:\\s|$).*$`,
  'm',
)
const match = headingPattern.exec(changelog)

if (!match) {
  process.exit(0)
}

const afterHeading = changelog.slice(match.index + match[0].length)
const nextHeading = /^## /m.exec(afterHeading)
const section = (
  nextHeading ? afterHeading.slice(0, nextHeading.index) : afterHeading
).trim()

if (section) {
  process.stdout.write(`${section}\n`)
}
