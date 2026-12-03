import { execFile } from 'node:child_process'
import {
  copyFile,
  cp,
  mkdir,
  mkdtemp,
  realpath,
  rm,
  symlink,
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

const repoRoot = process.cwd()
const tscBin = path.join(
  repoRoot,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'tsc.cmd' : 'tsc',
)
const consumerFiles = ['package-consumer.mts', 'package-consumer.cts']

async function runTypeCheck(label, vuePackageName, { skipLibCheck }) {
  const tempDir = await mkdtemp(path.join(tmpdir(), 'vue-avatar-3-types-'))
  try {
    const tempNodeModules = path.join(tempDir, 'node_modules')
    await mkdir(tempNodeModules, { recursive: true })

    const vueTarget = await realpath(
      path.join(repoRoot, 'node_modules', vuePackageName),
    )
    await symlink(vueTarget, path.join(tempNodeModules, 'vue'), 'junction')

    const pkgDir = path.join(tempNodeModules, 'vue-avatar-3')
    await mkdir(pkgDir, { recursive: true })
    await copyFile(
      path.join(repoRoot, 'package.json'),
      path.join(pkgDir, 'package.json'),
    )
    await cp(path.join(repoRoot, 'dist'), path.join(pkgDir, 'dist'), {
      recursive: true,
    })

    const testPaths = await Promise.all(
      consumerFiles.map(async (file) => {
        const dest = path.join(tempDir, file)
        await copyFile(path.join(repoRoot, 'tests', file), dest)
        return dest
      }),
    )

    const args = [
      '--ignoreConfig',
      '--noEmit',
      '--strict',
      '--target',
      'ES2022',
      '--module',
      'NodeNext',
      '--moduleResolution',
      'NodeNext',
      ...(skipLibCheck ? ['--skipLibCheck'] : []),
      ...testPaths,
    ]

    try {
      await execFileAsync(tscBin, args, { cwd: tempDir })
    } catch (error) {
      const details = [error.stdout, error.stderr].filter(Boolean).join('\n')
      throw new Error(
        `Type check failed for ${label} (skipLibCheck=${skipLibCheck}):\n${details}`,
      )
    }
  } finally {
    await rm(tempDir, { recursive: true, force: true })
  }
}

for (const [label, vuePackageName] of [
  ['vue (current)', 'vue'],
  ['vue@3.2.47', 'vue-3.2'],
]) {
  await runTypeCheck(label, vuePackageName, { skipLibCheck: false })
  await runTypeCheck(label, vuePackageName, { skipLibCheck: true })
}

console.log(
  'ESM and CommonJS type declarations passed for current Vue and Vue 3.2.47',
)
