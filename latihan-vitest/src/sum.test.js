import { describe, test, expect } from 'vitest'
import { sum } from './sum'

describe('sum', () => {
  test('sum(2, 3) menghasilkan 5', () => {
    expect(sum(2, 3)).toBe(5)
  })
  test('sum(-1, 1) menghasilkan 0', () => {
    expect(sum(-1, 1)).toBe(0)
  })

  test('sum(0, 0) menghasilkan 0', () => {
    expect(sum(0, 0)).toBe(0)
  })
})
