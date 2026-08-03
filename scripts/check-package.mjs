import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'

import * as Vue from 'vue'

const require = createRequire(import.meta.url)
const esm = await import('vue-avatar-3')
const cjs = require('vue-avatar-3')
const context = vm.createContext({ Vue })
const umd = await readFile('dist/vue-avatar-3.umd.js', 'utf8')

vm.runInContext(umd, context)

if (!esm.default || !cjs || !context.VueAvatar3) {
  throw new Error('One or more package formats failed to load')
}

console.log('ESM, CommonJS, and UMD package formats loaded successfully')
