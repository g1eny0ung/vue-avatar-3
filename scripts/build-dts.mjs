import { readFile, rm, writeFile } from 'node:fs/promises'

const avatarDtsPath = 'dist/Avatar.vue.d.ts'
const typesDtsPath = 'dist/types.d.ts'
const esmDtsPath = 'dist/vue-avatar-3.d.ts'
const cjsDtsPath = 'dist/vue-avatar-3.d.cts'

const typesDts = await readFile(typesDtsPath, 'utf8')

const vueImportPattern =
  /^import type \{ ImgHTMLAttributes \} from 'vue';\r?\n/m
if (!vueImportPattern.test(typesDts)) {
  throw new Error(
    `Unexpected ${typesDtsPath} format: missing ImgHTMLAttributes import`,
  )
}

if (!/^export interface AvatarProps \{/m.test(typesDts)) {
  throw new Error(
    `Unexpected ${typesDtsPath} format: missing AvatarProps interface`,
  )
}

const baseDts = typesDts
  .trim()
  .replace(
    vueImportPattern,
    "import type { DefineComponent, ImgHTMLAttributes } from 'vue';\n",
  )
  .replace(/^export (type|interface) /gm, '$1 ')

const esmDts = `${baseDts}\ndeclare const _default: DefineComponent<AvatarProps>;\nexport default _default;\n`
const cjsDts = `${baseDts}\ndeclare const _default: DefineComponent<AvatarProps>;\nexport = _default;\n`

await Promise.all([
  writeFile(esmDtsPath, esmDts, 'utf8'),
  writeFile(cjsDtsPath, cjsDts, 'utf8'),
  rm('dist/main.d.ts', { force: true }),
  rm(avatarDtsPath, { force: true }),
  rm(typesDtsPath, { force: true }),
  rm('dist/utils.d.ts', { force: true }),
])
