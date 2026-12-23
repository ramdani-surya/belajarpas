import type {
  LeadFormErrors,
  LeadFormInput,
  LeadFormValidationResult,
} from '../types/quiz'

const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateLeadForm(
  input: LeadFormInput,
): LeadFormValidationResult {
  const sanitized: LeadFormInput = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
  }

  const errors: LeadFormErrors = {}

  if (!sanitized.name) {
    errors.name = 'Nama lengkap wajib diisi.'
  } else if (sanitized.name.length < 2) {
    errors.name = 'Nama minimal terdiri dari 2 karakter.'
  } else if (sanitized.name.length > 100) {
    errors.name = 'Nama maksimal 100 karakter.'
  }

  if (!sanitized.email) {
    errors.email = 'Alamat email wajib diisi.'
  } else if (/\s/.test(sanitized.email)) {
    errors.email = 'Alamat email tidak boleh mengandung spasi.'
  } else if (sanitized.email.length > 254) {
    errors.email = 'Alamat email maksimal 254 karakter.'
  } else if (!EMAIL_FORMAT_REGEX.test(sanitized.email)) {
    errors.email = 'Masukkan format email yang valid (contoh: nama@domain.com).'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  }
}
