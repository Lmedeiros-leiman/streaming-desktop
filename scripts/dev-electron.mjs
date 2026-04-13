import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { dirname, join } from 'node:path'
import process from 'node:process'

const DEV_SERVER_URL = 'http://127.0.0.1:5173'
const require = createRequire(import.meta.url)
const electronBinary = require('electron')
const vitePackageRoot = dirname(require.resolve('vite/package.json'))
const typescriptPackageRoot = dirname(require.resolve('typescript/package.json'))
const viteCli = join(vitePackageRoot, 'bin', 'vite.js')
const tscCli = join(typescriptPackageRoot, 'bin', 'tsc')

function runCommand(command, args, options = {}) {
  return spawn(command, args, {
    stdio: 'inherit',
    ...options,
  })
}

function runBufferedCommand(command, args, options = {}) {
  const stdout = []
  const stderr = []

  const child = spawn(command, args, {
    stdio: ['ignore', 'pipe', 'pipe'],
    ...options,
  })

  child.stdout?.on('data', (chunk) => {
    stdout.push(chunk.toString())
  })

  child.stderr?.on('data', (chunk) => {
    stderr.push(chunk.toString())
  })

  return {
    child,
    flushOutput() {
      const output = `${stdout.join('')}${stderr.join('')}`.trim()

      if (output) {
        process.stderr.write(`${output}\n`)
      }
    },
  }
}

async function waitForServer(url, timeoutMs = 30000) {
  const startedAt = Date.now()

  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(url)

      if (response.ok) {
        return
      }
    } catch {
      // The dev server is not ready yet.
    }

    await new Promise((resolve) => {
      setTimeout(resolve, 300)
    })
  }

  throw new Error(`Timed out waiting for the renderer dev server at ${url}.`)
}

async function compileElectronRuntime() {
  console.log('Compiling Electron runtime...')

  await new Promise((resolve, reject) => {
    const command = runBufferedCommand(process.execPath, [tscCli, '-p', 'tsconfig.electron.json'], {
      cwd: process.cwd(),
      env: process.env,
    })

    command.child.on('exit', (code) => {
      if (code === 0) {
        resolve(undefined)
        return
      }

      command.flushOutput()
      reject(new Error(`Electron runtime compilation failed with code ${code ?? 'unknown'}.`))
    })
  })
}

async function main() {
  await compileElectronRuntime()

  const children = new Set()

  const shutdown = (exitCode = 0) => {
    for (const child of children) {
      if (!child.killed) {
        child.kill('SIGTERM')
      }
    }

    process.exit(exitCode)
  }

  process.on('SIGINT', () => shutdown(0))
  process.on('SIGTERM', () => shutdown(0))

  console.log('Starting desktop renderer...')

  const viteCommand = runBufferedCommand(
    process.execPath,
    [
      viteCli,
      '--host',
      '127.0.0.1',
      '--port',
      '5173',
      '--strictPort',
      '--clearScreen',
      'false',
      '--logLevel',
      'error',
    ],
    {
      cwd: process.cwd(),
      env: process.env,
    },
  )

  const viteProcess = viteCommand.child

  viteProcess.stderr?.on('data', (chunk) => {
    process.stderr.write(chunk)
  })

  viteProcess.stdout?.on('data', (chunk) => {
    const message = chunk.toString()

    if (message.toLowerCase().includes('error')) {
      process.stderr.write(message)
    }
  })

  children.add(viteProcess)
  viteProcess.on('exit', (code) => {
    if (code !== 0) {
      viteCommand.flushOutput()
      shutdown(code ?? 1)
    }
  })

  await waitForServer(DEV_SERVER_URL)
  console.log('Renderer ready. Launching desktop window...')

  const electronProcess = runCommand(electronBinary, ['./dist-electron/main.js'], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      VITE_DEV_SERVER_URL: DEV_SERVER_URL,
    },
  })

  children.add(electronProcess)
  electronProcess.on('exit', (code) => {
    shutdown(code ?? 0)
  })
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
