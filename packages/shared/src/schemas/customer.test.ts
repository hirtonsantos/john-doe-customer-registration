import { describe, it, expect } from 'vitest'
import { customerSchema } from './customer'

const validData = {
  fullName: 'Maria da Silva',
  cpf: '529.982.247-25',
  email: 'maria@email.com',
  favoriteColor: 'Azul' as const,
  notes: 'Observacao teste',
}

describe('customerSchema', () => {
  it('deve aceitar dados validos', () => {
    const result = customerSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('deve aceitar CPF sem formatacao', () => {
    const result = customerSchema.safeParse({ ...validData, cpf: '52998224725' })
    expect(result.success).toBe(true)
  })

  it('deve rejeitar nome curto', () => {
    const result = customerSchema.safeParse({ ...validData, fullName: 'Ab' })
    expect(result.success).toBe(false)
  })

  it('deve rejeitar CPF invalido', () => {
    const result = customerSchema.safeParse({ ...validData, cpf: '111.111.111-11' })
    expect(result.success).toBe(false)
  })

  it('deve rejeitar email invalido', () => {
    const result = customerSchema.safeParse({ ...validData, email: 'invalido' })
    expect(result.success).toBe(false)
  })

  it('deve rejeitar cor fora do arco-iris', () => {
    const result = customerSchema.safeParse({ ...validData, favoriteColor: 'Preto' })
    expect(result.success).toBe(false)
  })

  it('deve aceitar notes vazio', () => {
    const result = customerSchema.safeParse({ ...validData, notes: '' })
    expect(result.success).toBe(true)
  })

  it('deve aceitar sem notes (default vazio)', () => {
    const { notes: _notes, ...withoutNotes } = validData
    const result = customerSchema.safeParse(withoutNotes)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.notes).toBe('')
    }
  })
})
