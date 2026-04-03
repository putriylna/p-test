import { describe, test, expect } from 'vitest'
import { getDiscount } from './discount'

describe('getDiscount', () => {
  test('getDiscount(120000) → 12000', () => {
    expect(getDiscount(120000)).toBe(12000)
  })

  test('getDiscount(70000) → 3500', () => {
    expect(getDiscount(70000)).toBe(3500)
  })

  test('getDiscount(30000) → 0', () => {
    expect(getDiscount(30000)).toBe(0)
  })
})