import { readFile, rm, writeFile } from 'node:fs/promises'

const avatarDtsPath = 'dist/Avatar.vue.d.ts'
const typesDtsPath = 'dist/types.d.ts'
const esmDtsPath = 'dist/vue-avatar-3.d.ts'
const cjsDtsPath = 'dist/vue-avatar-3.d.cts'

const [avatarDts, typesDts] = await Promise.all([
  readFile(avatarDtsPath, 'utf8'),
  readFile(typesDtsPath, 'utf8'),
])

const typesImportPattern =
  /^import type \{ ImageOptions \} from '\.\/types';\r?\n/m
if (!typesImportPattern.test(avatarDts)) {
  throw new Error(
    `Unexpected ${avatarDtsPath} format: missing ImageOptions import`,
  )
}

const defaultExportPattern = /^export default _default;$/m
if (!defaultExportPattern.test(avatarDts)) {
  throw new Error(`Unexpected ${avatarDtsPath} format: missing default export`)
}

const inlinedTypes = typesDts.trim().replace(/^export type /m, 'type ')
const esmDts = avatarDts.replace(typesImportPattern, `${inlinedTypes}\n`)
const cjsDts = esmDts.replace(defaultExportPattern, 'export = _default;')

await Promise.all([
  writeFile(esmDtsPath, esmDts, 'utf8'),
  writeFile(cjsDtsPath, cjsDts, 'utf8'),
  rm('dist/main.d.ts', { force: true }),
  rm(avatarDtsPath, { force: true }),
  rm(typesDtsPath, { force: true }),
  rm('dist/utils.d.ts', { force: true }),
])
