import { ParaSpellError } from '@paraspell/sdk-common'

export class CustomAssetInvalidError extends ParaSpellError {
  constructor(msg: string) {
    super(msg)
  }
}
