import { z } from 'zod'
import { RAINBOW_COLORS } from './colors'

// Validacao de CPF (formato e digitos verificadores)
function isValidCPF(cpf: string): boolean {
  const cleaned = cpf.replace(/\D/g, '')
  if (cleaned.length !== 11) return false
  if (/^(\d)\1{10}$/.test(cleaned)) return false

  let sum = 0
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleaned.charAt(i)) * (10 - i)
  }
  let remainder = (sum * 10) % 11
  if (remainder === 10) remainder = 0
  if (remainder !== parseInt(cleaned.charAt(9))) return false

  sum = 0
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleaned.charAt(i)) * (11 - i)
  }
  remainder = (sum * 10) % 11
  if (remainder === 10) remainder = 0
  if (remainder !== parseInt(cleaned.charAt(10))) return false

  return true
}

export const customerSchema = z.object({
  fullName: z
    .string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(255, 'Nome deve ter no maximo 255 caracteres'),
  cpf: z
    .string()
    .regex(/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/, 'CPF invalido')
    .refine((val) => isValidCPF(val), 'CPF invalido'),
  email: z
    .string()
    .email('E-mail invalido')
    .max(255, 'E-mail deve ter no maximo 255 caracteres'),
  favoriteColor: z.enum(RAINBOW_COLORS, {
    errorMap: () => ({ message: 'Selecione uma cor valida' }),
  }),
  notes: z
    .string()
    .max(1000, 'Observacoes devem ter no maximo 1000 caracteres')
    .optional()
    .default(''),
})

export type CustomerInput = z.infer<typeof customerSchema>

export type CustomerResponse = CustomerInput & {
  id: string
  createdAt: string
}
