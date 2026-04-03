import { describe, test, expect } from 'vitest'
import { isValidEmail } from './email'

describe('isValidEmail', () => {
  test('"test@mail.com" → true', () => {
    expect(isValidEmail('test@mail.com')).toBe(true)
  })

  test('"invalid-email" → false', () => {
    expect(isValidEmail('invalid-email')).toBe(false)
  })

  test('"" → false', () => {
    expect(isValidEmail('')).toBe(false)
  })
})