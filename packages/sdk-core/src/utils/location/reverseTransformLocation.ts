import { flattenJunctions, Parents, type TLocation } from '@paraspell/sdk-common'

export const reverseTransformLocation = (location: TLocation): TLocation => {
  const parachainJunction = { Parachain: 1000 }

  const existingJunctions = location.interior === 'Here' ? [] : flattenJunctions(location.interior)

  const alreadyHasP1000 = existingJunctions.some(
    j =>
      typeof j === 'object' &&
      j !== null &&
      'Parachain' in j &&
      (j as { Parachain: number }).Parachain === 1000
  )

  if (alreadyHasP1000) {
    return { ...location, parents: Parents.ONE }
  }

  const allJunctions = [parachainJunction, ...existingJunctions]

  return {
    ...location,
    parents: Parents.ONE,
    interior: { [`X${allJunctions.length}`]: allJunctions }
  }
}
