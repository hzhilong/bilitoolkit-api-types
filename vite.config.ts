import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import path from 'node:path'

export default defineConfig((_env) => {
  return {
    root: __dirname,
    oxc: false,
    plugins: [
      // 生成 .d.ts 类型文件
      dts({
        tsconfigPath: 'tsconfig.dev.json',
        outDir: 'dist',
        entryRoot: 'src',
        // 将所有声明合并到一个文件中
        rollupTypes: false,
      }),
    ],
    resolve: {
      // 保留软链接（symlink）路径 -> 保持“import 时看到的路径结构”
      preserveSymlinks: true,
    },
    build: {
      // 代码混淆和压缩
      minify: true,
      lib: {
        entry: {
          index: path.resolve(__dirname, 'src/index.ts'),
        },
        // 库的名称，会作为全局变量名使用
        name: 'bilitoolkit-types',
        formats: ['es'],
        fileName: (format, entryName) => {
          if (format === 'es') {
            return `${entryName}.js`
          }
          return `${entryName}.umd.cjs`
        },
      },
      sourcemap: true,
      rolldownOptions: {
        external: ['@ybgnb/utils', '@ybgnb/bili-api'],
        output: {
          // 不保留目录结构
          preserveModules: false,
        },
      },
    },
  }
})
