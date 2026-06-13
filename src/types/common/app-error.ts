import { CommonError, getErrorMessage } from '@ybgnb/utils'

/**
 * APP 业务逻辑错误（不打印调用栈）
 */
export class AppError extends CommonError {
  constructor(message: string, cause?: unknown) {
    super(message, cause)

    this.name = new.target.name
    Object.setPrototypeOf(this, new.target.prototype)
  }
}

export function convertToAppError(error: unknown, prefix?: string) {
  return new AppError(`${prefix} ${getErrorMessage(error)}`, error)
}
