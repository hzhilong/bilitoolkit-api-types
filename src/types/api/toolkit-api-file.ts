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
  write(filePath: string, content: Uint8Array, overwrite?: boolean): Promise<void>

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

  /**
   * 打开文件，返回可用于读写操作的文件句柄。
   * @param filePath - 文件的相对路径（相对于 getRootDir()）
   * @param flags     打开模式
   */
  open(filePath: string, flags?: string | number): Promise<FileHandle>

  /**
   * 获取唯一文件名
   * 如果文件已存在，则自动添加序号避免重名
   * 例如：file.mp4 -> file - 1.
   *
   * @param fileName 文件名
   * @param fileDir 相对目录
   */
  getUniqueFileName(fileName: string, fileDir?: string): Promise<string>
}

/**
 * 文件句柄（适合分块读写大文件）
 */
export interface FileHandle {
  /** 将数据写入文件 */
  write(data: Uint8Array): Promise<void>

  /** 将缓冲区数据强制写入磁盘 */
  flush(): Promise<void>

  /** 从当前偏移量读取指定大小的数据，返回读取结果（包含数据和实际读取字节数） */
  read(size?: number): Promise<FileReadResult>

  /** 移动文件读写指针到指定位置 */
  seek(offset: number, whence?: FileSeekWhence): Promise<void>

  /** 获取文件状态（如大小、修改时间等） */
  stat(): Promise<FileStat>

  /**
   * 获取当前文件偏移量
   */
  tell(): Promise<number>

  /** 关闭文件句柄，释放资源 */
  close(): Promise<void>
}

export type FileSeekWhence = 'start' | 'current' | 'end'

export interface FileReadResult {
  data: Uint8Array
  eof: boolean
}

export interface FileStat {
  size: number
  createdAt?: number
  modifiedAt?: number
  isFile?: boolean
  isDirectory?: boolean
}
