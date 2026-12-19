export const isPrimitive = (obj: unknown): boolean => {
  return obj !== Object(obj)
}

const isNumeric = (value: unknown): value is number | bigint =>
  typeof value === 'number' || typeof value === 'bigint'

export const deepEqual = (obj1: unknown, obj2: unknown): boolean => {
  if (obj1 === obj2) return true

  if (isNumeric(obj1) && isNumeric(obj2)) return obj1 == obj2

  if (isPrimitive(obj1) && isPrimitive(obj2)) return obj1 === obj2

  if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
    return false
  }

  if (Array.isArray(obj1) !== Array.isArray(obj2)) {
    return false
  }

  const obj1Keys = Object.keys(obj1 as Record<string, unknown>)
  const obj2Keys = Object.keys(obj2 as Record<string, unknown>)

  if (obj1Keys.length !== obj2Keys.length) return false

  // Build a consumable pool of obj2 original keys grouped by their lowercased
  // form. Each obj2 key may be consumed at most once, preventing a single obj2
  // key from satisfying multiple case-colliding obj1 keys (e.g. "A" and "a").
  // Within a collision group we prefer an exact-case match over a
  // case-insensitive one so that {A:1,a:2} correctly pairs with {a:2,A:1}.
  const obj2KeyPool = new Map<string, string[]>()
  for (const k of obj2Keys) {
    const lk = k.toLowerCase()
    if (!obj2KeyPool.has(lk)) obj2KeyPool.set(lk, [])
    obj2KeyPool.get(lk)!.push(k)
  }

  for (const origKey1 of obj1Keys) {
    const lk = origKey1.toLowerCase()
    const pool = obj2KeyPool.get(lk)
    if (!pool || pool.length === 0) return false

    // Prefer an exact-case match within the pool so that key-order differences
    // between obj1 and obj2 do not cause incorrect cross-pairing.
    const exactIdx = pool.indexOf(origKey1)
    const origKey2 = exactIdx !== -1 ? pool.splice(exactIdx, 1)[0] : pool.shift()!

    const obj1Value = (obj1 as Record<string, unknown>)[origKey1]
    const obj2Value = (obj2 as Record<string, unknown>)[origKey2]

    if (!deepEqual(obj1Value, obj2Value)) return false
  }

  return true
}
