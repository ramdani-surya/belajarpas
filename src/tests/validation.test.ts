import { describe, expect, it } from 'vitest'
import { validateLeadForm } from '../utils/validation'

describe('validateLeadForm', () => {
  it('accepts valid normal input', () => {
    const result = validateLeadForm({
      name: 'Budi Santoso',
      email: 'budi@example.com',
    })

    expect(result.isValid).toBe(true)
    expect(result.errors).toEqual({})
    expect(result.sanitized).toEqual({
      name: 'Budi Santoso',
      email: 'budi@example.com',
    })
  })

  it('sanitizes surrounding spaces and lowercases email', () => {
    const result = validateLeadForm({
      name: '   Siti Aminah   ',
      email: '  Siti.Aminah@Kampus.AC.ID  ',
    })

    expect(result.isValid).toBe(true)
    expect(result.errors).toEqual({})
    expect(result.sanitized).toEqual({
      name: 'Siti Aminah',
      email: 'siti.aminah@kampus.ac.id',
    })
  })

  it('accepts email with plus tag and .ac.id subdomain', () => {
    const result = validateLeadForm({
      name: 'Raka Pratama',
      email: 'raka+belajarpas@mail.kampus.ac.id',
    })

    expect(result.isValid).toBe(true)
    expect(result.errors).toEqual({})
  })

  describe('name validation', () => {
    it('rejects empty name', () => {
      const result = validateLeadForm({ name: '', email: 'user@example.com' })
      expect(result.isValid).toBe(false)
      expect(result.errors.name).toBeDefined()
    })

    it('rejects whitespace-only name', () => {
      const result = validateLeadForm({ name: '   ', email: 'user@example.com' })
      expect(result.isValid).toBe(false)
      expect(result.errors.name).toBeDefined()
    })

    it('rejects 1-character name', () => {
      const result = validateLeadForm({ name: 'A', email: 'user@example.com' })
      expect(result.isValid).toBe(false)
      expect(result.errors.name).toBeDefined()
    })

    it('accepts 2-character name (minimum boundary)', () => {
      const result = validateLeadForm({ name: 'Al', email: 'user@example.com' })
      expect(result.isValid).toBe(true)
      expect(result.errors.name).toBeUndefined()
    })

    it('accepts 100-character name (maximum boundary)', () => {
      const result = validateLeadForm({
        name: 'a'.repeat(100),
        email: 'user@example.com',
      })
      expect(result.isValid).toBe(true)
      expect(result.errors.name).toBeUndefined()
    })

    it('rejects 101-character name', () => {
      const result = validateLeadForm({
        name: 'a'.repeat(101),
        email: 'user@example.com',
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.name).toBeDefined()
    })
  })

  describe('email validation', () => {
    it('rejects empty email', () => {
      const result = validateLeadForm({ name: 'Budi', email: '' })
      expect(result.isValid).toBe(false)
      expect(result.errors.email).toBeDefined()
    })

    it('rejects email without @ symbol', () => {
      const result = validateLeadForm({
        name: 'Budi',
        email: 'budigmail.com',
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.email).toBeDefined()
    })

    it('rejects email without domain/TLD such as user@localhost', () => {
      const result = validateLeadForm({
        name: 'Budi',
        email: 'user@localhost',
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.email).toBeDefined()
    })

    it('rejects email containing internal whitespace', () => {
      const result = validateLeadForm({
        name: 'Budi',
        email: 'budi santoso@example.com',
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.email).toBeDefined()
    })

    it('rejects email longer than 254 characters', () => {
      const longLocal = 'a'.repeat(244)
      const longEmail = `${longLocal}@domain.com` // 255 chars
      expect(longEmail.length).toBe(255)

      const result = validateLeadForm({
        name: 'Budi',
        email: longEmail,
      })
      expect(result.isValid).toBe(false)
      expect(result.errors.email).toBeDefined()
    })
  })
})
