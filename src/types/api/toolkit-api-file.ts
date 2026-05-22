/**
 * 文件相关的API（当前插件所属的文件夹）
 */
export interface ToolkitFileApi {
  /**
   * 获取当前环境的根目录路径
   */
  getRootDir(): Promise<string>
  /**
   * 判断是否文件是否存在
   */
  exists(filePath: string): Promise<boolean>

  /**
   * 读取文件
   */
  read(filePath: string): Promise<Uint8Array>

  /**
   * 写入文件
   */
  write(filePath: string, content: Uint8Array): Promise<void>

  /**
   * 分块写入
   */
  writeChunk(filePath: string, content: Uint8Array, position?: number): Promise<void>

  /**
   * 删除文件，不存在会抛异常
   */
  delete(filePath: string): Promise<void>

  /**
   * 批量删除文件
   */
  bulkDelete(filePaths: string[]): Promise<void>
}
