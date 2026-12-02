export type DemoArea = 'imm' | 'nonimm' | 'both'

export type DemoRequest = {
  name: string
  firm: string
  email: string
  phone: string
  area: DemoArea | ''
  size: string
  message: string
  consent: boolean
}

export const emptyRequest: DemoRequest = {
  name: '',
  firm: '',
  email: '',
  phone: '',
  area: '',
  size: '',
  message: '',
  consent: false,
}

export const MESSAGE_MAX = 500
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_CHARS = /^\+?[\d\s().-]+$/

export type FieldError = keyof DemoRequest | 'emailInvalid'

export function validate(r: DemoRequest): Partial<Record<keyof DemoRequest, FieldError>> {
  const e: Partial<Record<keyof DemoRequest, FieldError>> = {}
  if (r.name.trim().length < 3) e.name = 'name'
  if (r.firm.trim().length < 2) e.firm = 'firm'
  if (!r.email.trim()) e.email = 'email'
  else if (!EMAIL.test(r.email.trim())) e.email = 'emailInvalid'
  if (r.phone.trim()) {
    const digits = r.phone.replace(/\D/g, '').length
    if (!PHONE_CHARS.test(r.phone.trim()) || digits < 7 || digits > 15) e.phone = 'phone'
  }
  if (!r.area) e.area = 'area'
  if (!r.size) e.size = 'size'
  if (r.message.length > MESSAGE_MAX) e.message = 'message'
  if (!r.consent) e.consent = 'consent'
  return e
}

/**
 * Placeholder until the destination for demo requests is decided.
 * It does not send data anywhere: no network request, no storage.
 */
export async function submitDemoRequest(_request: DemoRequest): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 600))
}
