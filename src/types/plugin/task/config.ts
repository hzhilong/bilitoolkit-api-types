/**
 * 用户为任务填写的配置数据
 */
export type TaskConfig = Record<string, unknown>

/**
 * 任务配置结构定义（用于描述用户可填写的字段）
 */
export interface TaskConfigSchema {
  fields: TaskConfigField[]
}

/**
 * 单个配置字段定义
 */
export interface TaskConfigField {
  /** 字段唯一标识（对应 config 中的 key） */
  name: string

  /** 字段显示名称 */
  label: string

  /** 字段类型 */
  type: 'input' | 'textarea' | 'number' | 'select' | 'switch'

  /** 是否必填 */
  required?: boolean

  /** 默认值 */
  default?: unknown

  /** 可选项（用于 select 等） */
  options?: { label: string; value: unknown }[]

  /** 字段描述（用于提示） */
  description?: string

  /** 验证的正则 */
  regex?: string
}
