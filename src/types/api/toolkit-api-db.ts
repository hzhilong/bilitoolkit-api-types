/**
 * 数据库相关的API（当前插件所属的数据库）
 */
export interface ToolkitDBApi {
  /**
   * 获取当前环境的根目录路径
   */
  getRootDir(): Promise<string>
  /**
   * 判断是否存在该文档
   * @param id 文档id
   */
  has(id: string): Promise<boolean>

  /**
   * 读取文档
   * @param  id 文档id
   */
  read<T extends object>(id: string): Promise<T | null>

  /**
   * 初始化文档
   * @param id    文档id
   */
  init<T extends object>(id: string): Promise<T | null>
  /**
   * 初始化文档
   * @param id    文档id
   * @param defaultData  文档默认内容
   */
  init<T extends object>(id: string, defaultData: T): Promise<T>
  init<T extends object>(id: string, defaultData?: T): Promise<T | null>

  /**
   * 批量读取文档
   * @param  idPrefix 文档id前缀，为空则获取所有
   */
  bulkRead<T extends object>(idPrefix?: string): Promise<Array<T | null>>

  /**
   * 写入文档
   * @param  id 文档id
   * @param data 文档内容
   */
  write<T extends object>(id: string, data: T): Promise<void>

  /**
   * 批量写入文档
   * @param docs 文档
   */
  bulkWrite<T extends object>(docs: { id: string; data: T }[]): Promise<void>

  /**
   * 删除文档
   * @param  id 文档id
   */
  delete(id: string): Promise<void>

  /**
   * 批量删除文档
   * @param idPrefix 文档id前缀，为空则删除所有
   */
  bulkDelete(idPrefix?: string): Promise<string[]>
}
