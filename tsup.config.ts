import { defineConfig } from 'tsup'
import { resolve } from 'path'

const root = resolve(import.meta.dirname, './')

export default defineConfig(() => {
  return {
    platform: 'neutral',
    entry: {
      index: resolve(root, './src/index.ts'),
    },
    outDir: 'dist',
    format: ['esm', 'cjs'],
    sourcemap: true,
    dts: true,
    clean: true,
    minify: true,
    splitting: false,
    tsconfig: resolve(root, `tsconfig.dev.json`),
    esbuildOptions(options) {
      // 保留软链接（symlink）路径 -> 保持“import 时看到的路径结构”
      options.preserveSymlinks = true
    },
    outExtension({ format }) {
      return {
        js: format === 'esm' ? '.js' : '.cjs',
      }
    },
  }
})
