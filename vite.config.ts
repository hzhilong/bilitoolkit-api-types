import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import path from 'node:path'

export default defineConfig((_env) => {
  return {
    base: './',
    plugins: [
      // 生成 .d.ts 类型文件
      dts({
        // 指定 tsconfig.json 的路径
        tsconfigPath: 'tsconfig.json',
        // 输出目录
        outDir: 'dist',
        // 入口文件的根路径
        entryRoot: 'src',
        // 将所有声明合并到一个文件中
        rollupTypes: false,
      }),
    ],
    build: {
      // 代码混淆和压缩
      minify: true,
      lib: {
        // 库的入口文件
        entry: {
          index: path.resolve(__dirname, 'src/index.ts'),
        },
        // 库的名称，会作为全局变量名使用
        name: 'bilitoolkit-api-types',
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
        // 不想打包进库的依赖
        external: ['@ybgnb/utils', '@ybgnb/bili-api'],
        output: {
          // 不保留目录结构
          preserveModules: false,
          // 在 UMD 构建模式下为这些外部化的依赖提供一个全局变量
          //          globals: {
          //            '@ybgnb/bili-api': '@ybgnb/bili-api',
          //            '@ybgnb/utils': '@ybgnb/utils',
          //          },
        },
      },
    },
  }
})
